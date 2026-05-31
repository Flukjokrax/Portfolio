import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Repository } from "../types";
import { 
  Search, 
  Star, 
  GitFork, 
  AlertCircle, 
  HardDrive, 
  ExternalLink,
  SlidersHorizontal,
  FolderDot
} from "lucide-react";

interface RepositoryListProps {
  repositories: Repository[];
}

export default function RepositoryList({ repositories }: RepositoryListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [filterForks, setFilterForks] = useState("all"); // "all", "sources", "forks"

  // Dynamically extract all unique languages in real-time
  const availableLanguages = useMemo(() => {
    const list = new Set<string>();
    repositories.forEach((repo) => {
      if (repo.language) {
        list.add(repo.language);
      }
    });
    return ["All", ...Array.from(list).sort()];
  }, [repositories]);

  // Handle live client filtering states
  const filteredRepos = useMemo(() => {
    return repositories.filter((repo) => {
      const matchesSearch = 
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLanguage = 
        selectedLanguage === "All" || repo.language === selectedLanguage;

      const matchesFork = 
        filterForks === "all" ||
        (filterForks === "forks" && repo.fork) ||
        (filterForks === "sources" && !repo.fork);

      return matchesSearch && matchesLanguage && matchesFork;
    });
  }, [repositories, searchQuery, selectedLanguage, filterForks]);

  return (
    <div id="repository-list-container" className="space-y-6 font-sans">
      {/* Search & Filter Header Toolbar */}
      <div className="bg-card-github border border-border-github rounded-md p-4 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
        {/* Search Input Box */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-github" />
          <input
            id="repo-search-input"
            type="text"
            placeholder="Search repositories by name or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-github border border-border-github rounded-md text-text-github placeholder-muted-github text-sm focus:outline-none focus:border-accent-github transition-shadow"
          />
        </div>

        {/* Filter Selection Controls */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Language filter dropdown */}
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-muted-github" />
            <select
              id="repo-language-select"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-bg-github border border-border-github rounded-md text-xs text-text-github py-1.5 px-3 focus:outline-none focus:border-accent-github cursor-pointer"
            >
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Source/Fork Switch buttons */}
          <div className="flex border border-border-github rounded-md p-0.5 bg-bg-github text-xs">
            <button
              id="filter-forks-all"
              onClick={() => setFilterForks("all")}
              className={`px-3 py-1 rounded-sm transition duration-150 cursor-pointer ${
                filterForks === "all"
                  ? "bg-[#21262d] text-white font-semibold border border-border-github"
                  : "text-muted-github hover:text-[#c9d1d9]"
              }`}
            >
              All
            </button>
            <button
              id="filter-forks-sources"
              onClick={() => setFilterForks("sources")}
              className={`px-3 py-1 rounded-sm transition duration-150 cursor-pointer ${
                filterForks === "sources"
                  ? "bg-[#21262d] text-white font-semibold border border-border-github"
                  : "text-muted-github hover:text-[#c9d1d9]"
              }`}
            >
              Sources
            </button>
            <button
              id="filter-forks-forks"
              onClick={() => setFilterForks("forks")}
              className={`px-3 py-1 rounded-sm transition duration-150 cursor-pointer ${
                filterForks === "forks"
                  ? "bg-[#21262d] text-white font-semibold border border-border-github"
                  : "text-muted-github hover:text-[#c9d1d9]"
              }`}
            >
              Forks
            </button>
          </div>
        </div>
      </div>

      {/* Grid count stats */}
      <div className="flex justify-between items-center text-xs text-muted-github font-mono">
        <span>Showing {filteredRepos.length} of {repositories.length} public repositories</span>
        {selectedLanguage !== "All" && (
          <span className="text-accent-github font-semibold">Filtered for language: {selectedLanguage}</span>
        )}
      </div>

      {/* Repositories Cards Grid */}
      {filteredRepos.length === 0 ? (
        <motion.div
          id="no-repos-notified"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-card-github/60 border border-border-github rounded-md p-12 text-center"
        >
          <FolderDot className="w-10 h-10 text-muted-github mx-auto mb-2" />
          <h3 className="text-text-github font-medium text-sm">No repositories found</h3>
          <p className="text-muted-github text-xs mt-1 max-w-sm mx-auto">
            Try adjusting your search query, selecting another language filter, or looking through a different scope.
          </p>
        </motion.div>
      ) : (
        <div id="repositories-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredRepos.map((repo, idx) => (
              <motion.div
                key={repo.id}
                id={`repo-item-${repo.name}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.4) }}
                className="bg-card-github border border-border-github rounded-md p-5 hover:border-muted-github hover:bg-bg-github/40 transition duration-150 flex flex-col justify-between shadow-sm group relative"
              >
                {/* Cyber accent line for security-related repositories using accent blue */}
                {(repo.name.toUpperCase().includes("SECURITY") || repo.name.toUpperCase().includes("SENTINEL")) && (
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-github/80 rounded-t-md" />
                )}

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-accent-github tracking-tight text-sm break-all group-hover:underline transition-colors">
                      {repo.name}
                    </h3>
                    <a
                      id={`repo-link-btn-${repo.name}`}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-github hover:text-accent-github transition-colors shrink-0"
                      title="Inspect original source code on GitHub"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Fork Indicator Tag */}
                  {repo.fork && (
                    <span className="inline-flex items-center gap-1 text-[10px] bg-accent-github/10 text-accent-github px-2 py-0.5 rounded-full border border-accent-github/10 font-mono mt-1.5">
                      <GitFork className="w-2.5 h-2.5" />
                      Forked Project
                    </span>
                  )}

                  {/* Repository Description */}
                  <p className="text-muted-github text-xs leading-relaxed mt-2.5 line-clamp-3">
                    {repo.description || "Analytical utility repository with custom environment templates and system configurations."}
                  </p>
                </div>

                {/* Sub-card metadata stats */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-4 border-t border-border-github pt-3 text-[11px] text-muted-github font-mono">
                  {/* Language display pill */}
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5 text-[#c9d1d9]">
                      <span className="w-2 h-2 rounded-full bg-accent-github" />
                      {repo.language}
                    </span>
                  ) : (
                    <span className="text-muted-github">Documentation</span>
                  )}

                  {/* Quantitative stars & metrics */}
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1" title="Stars count">
                      <Star className="w-3.5 h-3.5 text-salmon-github" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1" title="Forks count">
                      <GitFork className="w-3.5 h-3.5 text-muted-github" />
                      {repo.forks_count}
                    </span>
                    <span className="flex items-center gap-1" title="Open issues count">
                      <AlertCircle className="w-3.5 h-3.5 text-salmon-github/80" />
                      {repo.open_issues_count}
                    </span>
                    <span className="flex items-center gap-1" title="Space footprint size">
                      <HardDrive className="w-3.5 h-3.5 text-muted-github" />
                      {repo.size > 1024 
                        ? `${(repo.size / 1024).toFixed(1)} MB`
                        : `${repo.size} KB`
                      }
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
