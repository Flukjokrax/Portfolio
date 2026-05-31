import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DeveloperReport, UserProfile, Repository } from "../types";
import { 
  Sparkles, 
  Dna, 
  BrainCircuit, 
  Flame, 
  Target, 
  Gauge, 
  Terminal,
  RefreshCw,
  Zap,
  Info
} from "lucide-react";

interface GeminiAuditProps {
  user: UserProfile;
  repos: Repository[];
}

export default function GeminiAudit({ user, repos }: GeminiAuditProps) {
  const [report, setReport] = useState<DeveloperReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const steps = [
    "Compiling programming patterns from repos...",
    "Scanning cybersecurity focus configurations...",
    "Invoking Gemini models on server-side nodes...",
    "Assembling strategic developer growth trajectory...",
    "Verifying integrity report..."
  ];

  const handleRunAnalysis = async () => {
    setLoading(true);
    setError(null);
    setLoadingStep(0);

    // Simulate loading steps in turn for user feedback
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: user.login,
          displayName: user.name,
          company: user.company,
          bio: user.bio,
          public_repos: user.public_repos,
          repos: repos
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to obtain server analytics. Please verify details and retry.");
      }

      const data = await response.json();
      setReport(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred during profile evaluation.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <div id="gemini-ai-analysis-studio" className="bg-card-github border border-border-github rounded-md p-6 shadow-md relative overflow-hidden font-sans">
      {/* Visual background gradient accents */}
      <div id="bg-radial-glow" className="absolute -top-24 -left-24 w-48 h-48 bg-success-github/2 rounded-full blur-3xl pointer-events-none" />
      <div id="bg-radial-glow-2" className="absolute -bottom-24 -right-24 w-48 h-48 bg-accent-github/2 rounded-full blur-3xl pointer-events-none" />

      {/* Header section describing AI Studio utility */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-github pb-5 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-success-github font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-4 h-4 text-success-github" />
            Gemini AI Integration
          </div>
          <h2 id="ai-studio-title" className="text-lg font-bold tracking-tight text-white mt-1">
            Server-Side Developer Archetype Evaluation
          </h2>
          <p className="text-xs text-muted-github mt-1 max-w-xl font-medium">
            Passes repository titles, written languages, and bio text to the Gemini AI API to compile an analysis of their developer ecosystem focus.
          </p>
        </div>

        {/* Action Button */}
        {!loading && !report && (
          <button
            id="run-ai-analysis-btn"
            onClick={handleRunAnalysis}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-success-github hover:bg-success-github/95 text-bg-github font-bold text-xs transition duration-150 shadow-sm active:scale-95 cursor-pointer shrink-0 animate-pulse"
          >
            <BrainCircuit className="w-4 h-4" />
            Generate Archetype Audit
          </button>
        )}

        {report && !loading && (
          <button
            id="re-run-ai-analysis-btn"
            onClick={handleRunAnalysis}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] hover:text-white border border-border-github font-semibold text-xs transition duration-150 active:scale-95 cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Re-Evaluate Profile
          </button>
        )}
      </div>

      {/* Inner Panels: Loading states, Results showcase, errors */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="analysis-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 relative z-10 text-center"
          >
            {/* Spinning helix structure or circle */}
            <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-success-github/10 animate-ping"></span>
              <Dna className="w-8 h-8 text-success-github animate-spin" style={{ animationDuration: "3s" }} />
            </div>
            
            <h3 id="scanning-status" className="text-text-github font-medium text-sm antialiased">{steps[loadingStep]}</h3>
            <p className="text-muted-github text-[10px] uppercase font-mono tracking-widest mt-1">Initializing secure token proxy...</p>
          </motion.div>
        )}

        {error && !loading && (
          <motion.div
            key="analysis-error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-salmon-github/10 border border-salmon-github/20 text-salmon-github p-4 rounded-md flex gap-3 text-xs"
          >
            <Zap className="w-5 h-5 shrink-0" />
            <div>
              <strong className="block font-semibold">Evaluation Interrupted</strong>
              <span className="block mt-1 opacity-90">{error}</span>
            </div>
          </motion.div>
        )}

        {/* Dashboard Empty State */}
        {!loading && !report && !error && (
          <motion.div
            key="analysis-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border border-dashed border-border-github rounded-md p-10 text-center relative z-10 bg-bg-github/30"
          >
            <BrainCircuit className="w-10 h-10 text-muted-github mx-auto mb-3" />
            <p className="text-text-github text-sm font-medium">Ready for Archetype Analysis</p>
            <p className="text-muted-github text-xs mt-1.5 max-w-md mx-auto leading-relaxed">
              Click the button above to run our machine-learning developer archetype diagnostic. Uses Gemini to analyze active code repositories structure.
            </p>
          </motion.div>
        )}

        {/* Audit Report Presentation Panel */}
        {report && !loading && !error && (
          <motion.div
            key="analysis-results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 relative z-10"
          >
            {/* Archetype banner heading */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-bg-github border border-border-github p-5 rounded-md">
              <div className="space-y-1">
                <span className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-bold">DEVELOPER ARCHETYPE ARCHITECTURE</span>
                <h3 id="analysed-archetype" className="text-lg font-bold text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-salmon-github shrink-0" />
                  {report.archetype}
                </h3>
              </div>

              {/* Versatility rating indicator */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="block text-[9px] text-muted-github uppercase font-mono tracking-wider font-bold">VERSATILITY RATIO</span>
                  <span className="text-xs font-mono text-text-github font-bold bg-bg-github/50 border border-border-github px-2 py-0.5 rounded-sm">
                    Score: {report.archetypeScore}/100
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full border border-border-github flex items-center justify-center bg-bg-github">
                  <Gauge className="w-5 h-5 text-accent-github" />
                </div>
              </div>
            </div>

            {/* AI Summary report narrative */}
            <div className="space-y-1">
              <h4 className="text-xs text-muted-github font-mono uppercase tracking-wider">Executive Core Summary</h4>
              <p id="ai-summary-text" className="text-[#c9d1d9] text-xs leading-relaxed bg-bg-github/40 border border-border-github p-4 rounded-md">
                {report.summary}
              </p>
            </div>

            {/* Grid breakdown of skills, strengths, trajectories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {/* Pillar 1: Top skills */}
              <div className="space-y-3">
                <h4 className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-bold flex items-center gap-1.5 border-b border-border-github pb-1.5">
                  <Dna className="w-3.5 h-3.5 text-accent-github" />
                  Primary Attributes
                </h4>
                <ul className="space-y-1.5 text-xs text-text-github font-medium font-mono">
                  {report.topSkills.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-2 bg-bg-github/40 border border-border-github px-2.5 py-1.5 rounded-sm">
                      <span className="w-1.5 h-1.5 bg-accent-github rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pillar 2: Architectural Strengths */}
              <div className="space-y-3">
                <h4 className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-bold flex items-center gap-1.5 border-b border-border-github pb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-salmon-github" />
                  Strategic Strengths
                </h4>
                <ul className="space-y-2 text-xs text-muted-github">
                  {report.strengths.map((str, idx) => (
                    <li key={idx} className="flex gap-2 items-start leading-relaxed font-semibold">
                      <span className="text-salmon-github select-none shrink-0 font-bold">&#10003;</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pillar 3: Trajectory/Opportunities */}
              <div className="space-y-3">
                <h4 className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-bold flex items-center gap-1.5 border-b border-border-github pb-1.5">
                  <Target className="w-3.5 h-3.5 text-success-github" />
                  Development Trajectory
                </h4>
                <ul className="space-y-2 text-xs text-muted-github">
                  {report.growthOpportunities.map((opp, idx) => (
                    <li key={idx} className="flex gap-2 items-start leading-relaxed font-semibold">
                      <span className="text-success-github select-none shrink-0">•</span>
                      <span>{opp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Grounding Info Signpost */}
            {report.simulated && (
              <div className="flex items-center gap-2 bg-accent-github/10 border border-accent-github/20 text-accent-github px-3.5 py-2.5 rounded-md text-[11px] leading-tight font-medium">
                <Info className="w-4 h-4 shrink-0" />
                <span>API token was not detected in developer secrets. A detailed mock evaluation structure was generated for presentation purposes.</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
