import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini AI client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not defined. AI Review options will be simulated.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Host health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Server-side Developer Analysis Endpoint using Gemini 3.5 Flash
app.post("/api/analyze", async (req, res) => {
  try {
    const { username, displayName, company, bio, public_repos, repos } = req.body;

    if (!username) {
      return res.status(400).json({ error: "Username is required for analysis." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Return a simulated high-quality response if Gemini is not configured, preventing crash
      return res.json({
        simulated: true,
        archetype: "Secured Systems & DevOps Strategist",
        summary: `Analytical evaluation for ${displayName || username}. Demonstrates a high-density footprint of utility projects focusing on cybersecurity, systems automation, and robust infrastructure deployments under the organization/company ${company || "Independent"}.`,
        topSkills: ["TypeScript", "Cyber-Security", "Docker", "DevOps", "Lisp", "System Hardening"],
        strengths: [
          "Security-First Implementation: High density of security portals and scanning interfaces.",
          "Polylingual Versatility: Capabilities ranging from web-focused TypeScript to system-native Common Lisp.",
          "Automation-Oriented Mindset: Automation of local systems and home servers."
        ],
        growthOpportunities: [
          "Expand test coverages on custom security platforms.",
          "Introduce hardware cryptography modules for home systems.",
          "Author and release official utility packages to NPM/PyPI."
        ],
        archetypeScore: 92,
        reviewerBio: "Reviewer AI - Decenters cybernetics and compiles strategic recommendations from active code structures."
      });
    }

    const simplifiedRepos = (repos || []).slice(0, 20).map((r: any) => ({
      name: r.name,
      description: r.description || "No description",
      language: r.language || "Not specified",
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0
    }));

    const systemPrompt = `You are an elite developer coach and technical architect auditor.
Your job is to analyze a developer's GitHub profile data and their recent repositories to compile a technical profile archetype, a concise code audit report, and insightful recommendations.
Always maintain an encouraging, highly professional, objective, and expert tone. No sales pitch, no flowery fluff. Strictly focus on technical reality and authentic appreciation.`;

    const userPrompt = `Please analyze the following developer data:
Username: ${username}
Real Name: ${displayName || "None"}
Company specified: ${company || "None"}
Bio: ${bio || "None"}
Public Repos Count: ${public_repos || 0}

Recent Repositories list:
${JSON.stringify(simplifiedRepos, null, 2)}

Provide your response in strict JSON format matching this schema:
{
  "archetype": "string descriptive title, e.g. Cyber Security Practitioner & System Architect",
  "summary": "1-2 paragraphs summarizing their code focus, technologies, and structural highlights",
  "topSkills": ["array of 5-6 core programming strings or security fields"],
  "strengths": ["3 distinct analytical bullet points of key architectural strengths shown in their projects"],
  "growthOpportunities": ["3 distinct reassuring, actionable opportunities of skills or elements to learn/integrate next"],
  "archetypeScore": 50-100 score integer reflecting their structural versatility
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["archetype", "summary", "topSkills", "strengths", "growthOpportunities", "archetypeScore"],
          properties: {
            archetype: { type: Type.STRING },
            summary: { type: Type.STRING },
            topSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            growthOpportunities: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            archetypeScore: { type: Type.INTEGER }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    return res.json({ ...parsedData, simulated: false });

  } catch (err: any) {
    console.error("Gemini analysis error:", err?.message || err);
    res.status(500).json({ error: "Failed to perform Gemini analysis process: " + (err?.message || String(err)) });
  }
});

// Set up server assets and index delivery based on environment mode
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("🛠️ Starting development server with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("🚀 Starting production server in standalone Mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`📡 Full-Stack Dev Server successfully bound on http://0.0.0.0:${PORT}`);
  });
}

bootstrap();
