import { motion } from "motion/react";
import { SecurityAsset } from "../types";
import { 
  ShieldCheck, 
  ShieldAlert, 
  AlertTriangle, 
  Lock, 
  CheckCircle2, 
  Percent, 
  Terminal,
  Activity,
  UserCheck
} from "lucide-react";

interface SecurityConsoleProps {
  score: number;
  assets: SecurityAsset[];
}

export default function SecurityConsole({ score, assets }: SecurityConsoleProps) {
  // Determine severity tier based on overall alignment score
  const getScoreColor = (val: number) => {
    if (val >= 90) return "text-success-github border-success-github/20 bg-success-github/5";
    if (val >= 75) return "text-accent-github border-accent-github/20 bg-accent-github/5";
    if (val >= 60) return "text-salmon-github border-salmon-github/20 bg-salmon-github/5";
    return "text-salmon-github border-salmon-github/20 bg-salmon-github/5";
  };

  const getScoreGlow = (val: number) => {
    if (val >= 90) return "bg-success-github/10";
    if (val >= 75) return "bg-accent-github/10";
    if (val >= 60) return "bg-salmon-github/10";
    return "bg-salmon-github/10";
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "secure":
        return {
          color: "bg-success-github/10 text-success-github border-success-github/20",
          icon: <ShieldCheck className="w-3.5 h-3.5" />,
          label: "Audit Pass"
        };
      case "high":
        return {
          color: "bg-salmon-github/15 text-salmon-github border-salmon-github/20",
          icon: <ShieldAlert className="w-3.5 h-3.5" />,
          label: "Precaution"
        };
      case "medium":
        return {
          color: "bg-salmon-github/10 text-salmon-github border-salmon-github/20",
          icon: <AlertTriangle className="w-3.5 h-3.5" />,
          label: "Advisory"
        };
      case "low":
        return {
          color: "bg-accent-github/10 text-accent-github border-accent-github/20",
          icon: <Lock className="w-3.5 h-3.5" />,
          label: "Informed"
        };
      default:
        return {
          color: "bg-[#21262d] text-text-github border-border-github",
          icon: <CheckCircle2 className="w-3.5 h-3.5" />,
          label: "Audit General"
        };
    }
  };

  return (
    <div id="cyber-security-console" className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
      {/* Visual Safety Gauge (Left Third) */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card-github border border-border-github rounded-md p-6 flex flex-col items-center justify-between shadow-sm relative overflow-hidden"
      >
        <div className={`absolute top-0 right-0 w-24 h-24 ${getScoreGlow(score)} rounded-full blur-3xl pointer-events-none`} />

        <div className="w-full text-center mb-4">
          <div className="flex items-center justify-center gap-1.5 text-xs text-muted-github tracking-widest font-mono uppercase">
            <Terminal className="w-3.5 h-3.5 text-success-github" />
            Integrity Scanner
          </div>
          <h3 className="text-white font-semibold text-base mt-1">Profile Alignment</h3>
        </div>

        {/* CSS-based high-fidelity semi-radial speedometer gauge */}
        <div className="relative flex items-center justify-center w-40 h-40 mt-2">
          {/* Radial meter background svg representation */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="68"
              className="stroke-bg-github fill-none"
              strokeWidth="10"
            />
            <circle
              cx="80"
              cy="80"
              r="68"
              className={`fill-none stroke-current transition-all duration-1000 ease-out`}
              strokeWidth="10"
              strokeDasharray={2 * Math.PI * 68}
              strokeDashoffset={2 * Math.PI * 68 * (1 - score / 100)}
              style={{
                stroke: score >= 90 ? "#39d353" : score >= 70 ? "#58a6ff" : "#f78166"
              }}
            />
          </svg>

          {/* Central absolute value counter readout */}
          <div className="absolute text-center">
            <span className="block text-4xl font-extrabold text-white font-mono tracking-tight select-none">
              {score}
            </span>
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-muted-github">
              ALIGNMENT
            </span>
          </div>
        </div>

        {/* Integrity status text & diagnostics code tag */}
        <div className="w-full text-center mt-4">
          <div className={`inline-flex items-center gap-1 px-3 py-1 text-xs border rounded-md font-mono ${getScoreColor(score)}`}>
            <Activity className="w-3.5 h-3.5" />
            STATUS: {score >= 90 ? "SECURED ARCHITECT" : score >= 75 ? "ACTIVE DEVOPS" : "PASSING BASELINE"}
          </div>
          <p className="text-muted-github text-[10px] font-mono mt-3 text-center border-t border-border-github pt-3">
            SecTarget: flukjokrax_verified_profile
          </p>
        </div>
      </motion.div>

      {/* Structured Detailed Audit Reports (Right Two-Thirds) */}
      <motion.div
        initial={{ opacity: 0, x: 15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card-github border border-border-github rounded-md p-6 lg:col-span-2 shadow-sm flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between border-b border-border-github pb-3 mb-4">
            <h3 id="security-scans-header" className="font-semibold text-white text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success-github" />
              Dynamic Cybersecurity Scan Findings
            </h3>
            <span className="text-[10px] font-mono text-muted-github uppercase bg-bg-github px-2 py-0.5 rounded border border-border-github">
              {assets.length} Checks Compiled
            </span>
          </div>

          {/* List of scanned assets (findings) */}
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {assets.map((asset, index) => {
              const badge = getSeverityBadge(asset.severity);
              return (
                <div
                  key={index}
                  className="bg-bg-github/60 border border-border-github/50 rounded-md p-3 group hover:border-muted-github hover:bg-bg-github transition duration-150"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold text-slate-200 tracking-tight group-hover:text-white transition-colors">
                      {asset.title}
                    </h4>
                    <span className={`inline-flex items-center gap-1 px-2 py-px rounded text-[9px] font-mono font-medium border uppercase ${badge.color}`}>
                      {badge.icon}
                      {badge.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-github leading-relaxed mt-1.5 font-medium">
                    {asset.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security Policy Compliance Footnote */}
        <div className="flex items-center gap-2 mt-4 bg-bg-github/70 border border-border-github/40 rounded-md p-2 text-[10px] text-muted-github font-mono leading-none">
          <UserCheck className="w-3.5 h-3.5 text-success-github shrink-0" />
          <span>Calculated directly from public repositories profiles and developer asset structure.</span>
        </div>
      </motion.div>
    </div>
  );
}
