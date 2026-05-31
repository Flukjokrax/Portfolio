import { useState, useEffect, useMemo, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  UserProfile, 
  Repository, 
  SecurityAsset 
} from "./types";
import { 
  calculateLanguageStats, 
  calculateProfileAverages, 
  computeSecurityPosture 
} from "./utils";
import UserProfileCard from "./components/UserProfileCard";
import RepositoryList from "./components/RepositoryList";
import SecurityConsole from "./components/SecurityConsole";
import GeminiAudit from "./components/GeminiAudit";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell 
} from "recharts";
import { 
  Github, 
  Terminal, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  Activity, 
  Code2, 
  UserPlus, 
  Search,
  BookOpen,
  GitBranch,
  Star,
  RefreshCw,
  FolderLock
} from "lucide-react";

export default function App() {
  const [username, setUsername] = useState("Flukjokrax");
  const [searchHandle, setSearchHandle] = useState("");
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorHeader, setErrorHeader] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"portfolio" | "projects" | "security" | "gemini">("portfolio");

  // Fetch full developer statistics on mount or selected handle change
  const fetchDeveloperDetails = async (targetUser: string) => {
    setLoading(true);
    setErrorHeader(null);
    try {
      // Step 1: Query profile info
      const profileRes = await fetch(`https://api.github.com/users/${targetUser}`);
      if (!profileRes.ok) {
        throw new Error(`Profile target '${targetUser}' not found on GitHub's central registrar.`);
      }
      const profileData: UserProfile = await profileRes.json();
      setUserProfile(profileData);

      // Step 2: Query active public repos
      const reposRes = await fetch(`https://api.github.com/users/${targetUser}/repos?sort=updated&per_page=100`);
      if (!reposRes.ok) {
        throw new Error("Unable to retrieve project configurations.");
      }
      const reposData: Repository[] = await reposRes.json();
      setRepositories(reposData);
    } catch (err: any) {
      console.error(err);
      setErrorHeader(err?.message || "Communication failure querying the GitHub public APIs.");
    } finally {
      setLoading(false);
    }
  };

  // Perform dynamic fetch for preloaded user on mount
  useEffect(() => {
    fetchDeveloperDetails("Flukjokrax");
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchHandle.trim()) {
      setUsername(searchHandle.trim());
      fetchDeveloperDetails(searchHandle.trim());
      setSearchHandle("");
    }
  };

  // On-the-fly computed general statistics & language trends via useMemo
  const languageStats = useMemo(() => {
    return calculateLanguageStats(repositories).slice(0, 7); // Display top 7 languages
  }, [repositories]);

  const profileAverages = useMemo(() => {
    return calculateProfileAverages(repositories);
  }, [repositories]);

  const securityReport = useMemo(() => {
    return computeSecurityPosture(repositories);
  }, [repositories]);

  // Color mappings representing aesthetic cyber-palette
  const CHART_LANG_COLORS = ["#39d353", "#58a6ff", "#f78166", "#d85cff", "#ff5c75", "#ffd55c", "#8b949e"];

  return (
    <div id="developer-portfolio-space" className="min-h-screen bg-bg-github text-text-github flex flex-col font-sans selection:bg-accent-github/30 selection:text-white">
      
      {/* Top thin border */}
      <div className="h-[1px] w-full bg-border-github shrink-0" />

      {/* Main Container Wrapper */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {/* Navigation & Search Bar Banner */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-github pb-5">
          {/* Logo Brand / System Info */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-card-github border border-border-github flex items-center justify-center text-accent-github font-bold tracking-tight shadow-sm">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm font-extrabold text-white tracking-tight">DEV_PORTFOLIO_DASHBOARD</h1>
                <span className="inline-flex items-center gap-1 px-1.5 py-px bg-card-github border border-border-github text-[10px] text-accent-github font-mono rounded-sm font-bold">
                  v2.0
                </span>
              </div>
              <p className="text-xs text-muted-github font-sans tracking-tight mt-0.5">Systems Inspector & Analytics Hub</p>
            </div>
          </div>

          {/* Core Target Profile Selector Search bar */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-github" />
              <input
                id="header-username-search"
                type="text"
                placeholder="Lookup Github handle..."
                value={searchHandle}
                onChange={(e) => setSearchHandle(e.target.value)}
                className="w-52 pl-8 pr-3 py-1.5 bg-card-github border border-border-github rounded-md text-xs text-text-github placeholder-muted-github focus:outline-none focus:border-accent-github transition-all"
              />
            </div>
            <button
              id="lookup-user-submit-btn"
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-border-github text-[#c9d1d9] hover:text-white text-xs font-semibold select-none cursor-pointer duration-150 active:scale-95 shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Inspect User
            </button>
          </form>
        </header>

        {/* Global Level Server / Net Communication Error State */}
        {errorHeader && (
          <div id="global-errors-banner" className="bg-salmon-github/10 border border-salmon-github/20 text-salmon-github text-xs px-4 py-3 rounded-md flex gap-x-2 item-start shadow-sm">
            <span className="font-bold shrink-0">⚠️ Error: </span>
            <span className="font-semibold">{errorHeader}</span>
          </div>
        )}

        {/* Loading Shell Mask representatively */}
        {loading ? (
          <div id="overall-loading-mask" className="flex-1 flex flex-col items-center justify-center py-24">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <span className="absolute animate-ping inline-flex h-full w-full rounded-full bg-success-github/10 opacity-75"></span>
              <RefreshCw className="w-6 h-6 text-success-github animate-spin" />
            </div>
            <span className="block mt-4 text-xs font-mono text-muted-github uppercase tracking-widest">Querying GitHub Public APIs...</span>
          </div>
        ) : (
          userProfile && (
            <div className="flex flex-col gap-6 min-h-0">
              
              {/* Primary Developer Banner Block Card */}
              <UserProfileCard user={userProfile} />

              {/* Navigation Tabs Switcher */}
              <div id="tabs-navigation-panel" className="flex border-b border-border-github overflow-x-auto gap-2 scrollbar-none">
                <button
                  id="tab-select-portfolio"
                  onClick={() => setActiveTab("portfolio")}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide border-b-2 transition duration-200 cursor-pointer shrink-0 ${
                    activeTab === "portfolio"
                      ? "border-salmon-github text-white font-bold bg-[#161b22]/30"
                      : "border-transparent text-muted-github hover:text-text-github hover:border-border-github"
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Portfolio Overview
                </button>
                <button
                  id="tab-select-projects"
                  onClick={() => setActiveTab("projects")}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide border-b-2 transition duration-200 cursor-pointer shrink-0 ${
                    activeTab === "projects"
                      ? "border-salmon-github text-white font-bold bg-[#161b22]/30"
                      : "border-transparent text-muted-github hover:text-text-github hover:border-border-github"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Public Vaults ({repositories.length})
                </button>
                <button
                  id="tab-select-security"
                  onClick={() => setActiveTab("security")}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide border-b-2 transition duration-200 cursor-pointer shrink-0 ${
                    activeTab === "security"
                      ? "border-salmon-github text-white font-bold bg-[#161b22]/30"
                      : "border-transparent text-muted-github hover:text-text-github hover:border-border-github"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Security alignment ({securityReport.securityScore}%)
                </button>
                <button
                  id="tab-select-gemini"
                  onClick={() => setActiveTab("gemini")}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide border-b-2 transition duration-200 cursor-pointer shrink-0 ${
                    activeTab === "gemini"
                      ? "border-salmon-github text-white font-bold bg-[#161b22]/30"
                      : "border-transparent text-muted-github hover:text-text-github hover:border-border-github"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Gemini AI Archetype
                </button>
              </div>

              {/* Central Screen Renderer with transition animations */}
              <main id="tab-viewport" className="flex-1 min-h-0">
                <AnimatePresence mode="wait">
                  {activeTab === "portfolio" && (
                    <motion.div
                      key="portfolio-view"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* Dynamic Stats Grid Cards */}
                      <section id="metrical-dashboard-grid" className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-card-github border border-border-github rounded-md p-4 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-semibold">Total Star Footprint</span>
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-2xl font-bold font-mono tracking-tight text-white">{profileAverages.totalStars}</span>
                            <Star className="w-4 h-4 text-salmon-github shrink-0" />
                          </div>
                        </div>
                        <div className="bg-card-github border border-border-github rounded-md p-4 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-semibold">Total Fork Footprint</span>
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-2xl font-bold font-mono tracking-tight text-white">{profileAverages.totalForks}</span>
                            <GitBranch className="w-4 h-4 text-accent-github shrink-0" />
                          </div>
                        </div>
                        <div className="bg-card-github border border-border-github rounded-md p-4 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-semibold">Average Code Scope Size</span>
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-2xl font-bold font-mono tracking-tight text-white">
                              {profileAverages.averageSizeKb > 1024 
                                ? `${(profileAverages.averageSizeKb / 1024).toFixed(1)} MB` 
                                : `${profileAverages.averageSizeKb} KB`}
                            </span>
                          </div>
                        </div>
                        <div className="bg-card-github border border-border-github rounded-md p-4 flex flex-col justify-between relative overflow-hidden">
                          <span className="text-[10px] text-muted-github font-mono uppercase tracking-wider font-semibold">Licensing Level Coverage</span>
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-2xl font-bold font-mono tracking-tight text-white">
                              {repositories.length > 0
                                ? `${Math.round((repositories.filter(r => r.license).length / repositories.length) * 100)}%`
                                : "0%"}
                            </span>
                          </div>
                        </div>
                      </section>

                      {/* Tech Stack Distribution Grid */}
                      <section id="tech-distribution-board" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Recharts chart area (Left Two-Thirds) */}
                        <div className="bg-card-github border border-border-github rounded-md p-5 lg:col-span-2 shadow-sm flex flex-col justify-between">
                          <div>
                            <h3 className="font-semibold text-white text-sm tracking-tight">Ecosystem Language Footprint</h3>
                            <p className="text-muted-github text-xs mt-0.5 font-medium">Density of active repository allocations by coding language</p>
                          </div>
                          
                          {languageStats.length === 0 ? (
                            <div className="h-64 flex items-center justify-center text-muted-github text-xs font-mono">
                              No metrics to aggregate details.
                            </div>
                          ) : (
                            <div className="h-64 mt-4 text-xs font-mono">
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                  data={languageStats}
                                  margin={{ top: 20, right: 10, left: -20, bottom: 5 }}
                                >
                                  <XAxis 
                                    dataKey="name" 
                                    stroke="#8b949e" 
                                    tickLine={false} 
                                    axisLine={false} 
                                    fontSize={10} 
                                  />
                                  <YAxis 
                                    stroke="#8b949e" 
                                    tickLine={false} 
                                    axisLine={false} 
                                    fontSize={10} 
                                  />
                                  <Tooltip
                                    cursor={{ fill: '#161b22', opacity: 0.2 }}
                                    contentStyle={{
                                      backgroundColor: "#0d1117",
                                      borderColor: "#30363d",
                                      borderRadius: "6px",
                                      color: "#c9d1d9",
                                      fontSize: "11px",
                                      fontFamily: "monospace"
                                    }}
                                  />
                                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                    {languageStats.map((entry, index) => (
                                      <Cell 
                                        key={`cell-${index}`} 
                                        fill={CHART_LANG_COLORS[index % CHART_LANG_COLORS.length]} 
                                      />
                                    ))}
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          )}
                        </div>

                        {/* Tech list and percentages scorecard (Right One-Third) */}
                        <div className="bg-card-github border border-border-github rounded-md p-5 shadow-sm flex flex-col justify-between">
                          <div>
                            <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-1.5 border-b border-border-github pb-2.5 mb-3.5">
                              <Terminal className="w-4 h-4 text-accent-github shrink-0" />
                              Calculated Shares
                            </h3>
                            
                            <div className="space-y-3.5">
                              {languageStats.map((lang, index) => (
                                <div key={lang.name} className="space-y-1">
                                  <div className="flex items-center justify-between text-xs font-mono">
                                    <span className="text-text-github font-semibold">{lang.name}</span>
                                    <span className="text-muted-github font-semibold">{lang.value} Repos ({Math.round(lang.percentage)}%)</span>
                                  </div>
                                  <div className="h-1.5 w-full bg-bg-github rounded-full overflow-hidden">
                                    <div 
                                      className="h-full rounded-full transition-all duration-500" 
                                      style={{ 
                                        width: `${lang.percentage}%`,
                                        backgroundColor: CHART_LANG_COLORS[index % CHART_LANG_COLORS.length]
                                      }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-border-github pt-3.5 mt-4 flex items-center gap-2 text-[10px] text-muted-github font-mono">
                            <Activity className="w-3.5 h-3.5 text-accent-github shrink-0" />
                            <span>Analysis evaluated across first-party developer modules.</span>
                          </div>
                        </div>
                      </section>
                    </motion.div>
                  )}

                  {activeTab === "projects" && (
                    <motion.div
                      key="projects-view"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <RepositoryList repositories={repositories} />
                    </motion.div>
                  )}

                  {activeTab === "security" && (
                    <motion.div
                      key="security-view"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <SecurityConsole 
                        score={securityReport.securityScore} 
                        assets={securityReport.assetsList} 
                      />
                    </motion.div>
                  )}

                  {activeTab === "gemini" && (
                    <motion.div
                      key="gemini-view"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <GeminiAudit user={userProfile} repos={repositories} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>
            </div>
          )
        )}
      </div>

      {/* Structured Footer */}
      <footer id="system-dashboard-footer" className="bg-[#010409] border-t border-border-github mt-12 py-6 text-center text-[10px] font-mono text-muted-github tracking-tight shrink-0">
        <div>
          GitHub Developer Portfolio Visualizer & Security Inspector • Created in partnership with AI Studio Build
        </div>
        <div className="mt-1 text-muted-github/60">
          Source references pre-loaded content context: @Flukjokrax
        </div>
      </footer>
    </div>
  );
}
