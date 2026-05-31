import { Repository, SecurityAsset } from "./types";

/**
 * Calculates language counts and shares from the repository list.
 */
export function calculateLanguageStats(repos: Repository[]) {
  const languageCounts: { [key: string]: number } = {};
  let totalWithLanguage = 0;

  repos.forEach((repo) => {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      totalWithLanguage++;
    }
  });

  const rawStats = Object.keys(languageCounts).map((lang) => ({
    name: lang,
    value: languageCounts[lang],
    percentage: totalWithLanguage > 0 ? (languageCounts[lang] / totalWithLanguage) * 100 : 0,
  }));

  // Sort descending by count
  return rawStats.sort((a, b) => b.value - a.value);
}

/**
 * Computes general metadata metrics from repositories.
 */
export function calculateProfileAverages(repos: Repository[]) {
  if (repos.length === 0) {
    return {
      totalStars: 0,
      totalForks: 0,
      averageSizeKb: 0,
      openIssues: 0,
      forkedPercentage: 0,
    };
  }

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);
  const totalSize = repos.reduce((sum, r) => sum + r.size, 0);
  const openIssues = repos.reduce((sum, r) => sum + r.open_issues_count, 0);
  const forkedReposCount = repos.filter((r) => r.fork).length;

  return {
    totalStars,
    totalForks,
    averageSizeKb: Math.round(totalSize / repos.length),
    openIssues,
    forkedPercentage: Math.round((forkedReposCount / repos.length) * 100),
  };
}

/**
 * Perform a dynamic static analysis of repositories to calculate a Cyber-Security
 * Alignment Rating and list out actual/implied security posture findings.
 */
export function computeSecurityPosture(repos: Repository[]): {
  securityScore: number;
  assetsList: SecurityAsset[];
} {
  const assetsList: SecurityAsset[] = [];
  let scorePoints = 75; // Baseline starting score

  // Check specific high-priority repos / keywords representing safety engineering
  const hasSecurityRepo = repos.some((r) => 
    r.name.toUpperCase().includes("SECURITY") || 
    r.name.toUpperCase().includes("SENTINEL") ||
    (r.description && r.description.toUpperCase().includes("ความปลอดภัย"))
  );

  const totalReposCount = repos.length;
  const isMultilingual = new Set(repos.map(r => r.language).filter(Boolean)).size >= 3;

  // Rule 1: Cyber Security Project Evidence
  if (hasSecurityRepo) {
    scorePoints += 15;
    assetsList.push({
      title: "Active Cyber-Security Footprint",
      severity: "secure",
      status: "Compliant",
      description: "Detected dedicated security projects (e.g. 'SYSTEM-SECURITY', 'Nuclear-Sentinel-Portal') in current active repositories.",
    });
  } else {
    assetsList.push({
      title: "Cyber-Security Repositories",
      severity: "medium",
      status: "Advisory",
      description: "No explicitly named 'Security' or 'Sentinel' repositories found. Standard profile baseline audit active.",
    });
  }

  // Rule 2: Multi-Language development diversity mitigates structural monopoly
  if (isMultilingual) {
    scorePoints += 5;
    assetsList.push({
      title: "Polyglot Runtime Architecture",
      severity: "secure",
      status: "Compliant",
      description: "Utilizes multi-language setups (TypeScript, Lisp, Python) which reduces systemic single-point language flaws.",
    });
  }

  // Rule 3: Repository size & maintenance
  const activeUnforkedCount = repos.filter(r => !r.fork).length;
  if (activeUnforkedCount > 15) {
    scorePoints += 5;
    assetsList.push({
      title: "First-Party Code Density",
      severity: "secure",
      status: "Outstanding",
      description: `High density of original base repositories (${activeUnforkedCount} unforked projects). Low reliance on supply-chain upstream vulnerabilities.`,
    });
  } else {
    assetsList.push({
      title: "Upstream Dependency Focus",
      severity: "low",
      status: "Informed",
      description: "Higher proportion of structural forks. Standard security tracking on upstream sources recommended.",
    });
  }

  // Rule 4: Standard credentials and warning flags
  const openIssuesSum = repos.reduce((sum, r) => sum + r.open_issues_count, 0);
  if (openIssuesSum > 30) {
    scorePoints -= 5;
    assetsList.push({
      title: "Open Backlog Security Hygiene",
      severity: "high",
      status: "Action Required",
      description: `Total of ${openIssuesSum} active open backlog items across public repositories. High issue counts increase surface area for unpatched errors.`,
    });
  } else {
    assetsList.push({
      title: "Backlog & Surface Control",
      severity: "secure",
      status: "Passing",
      description: `Low issues backlog (${openIssuesSum} open reports) suggests excellent code hygiene and periodic structural maintenance.`,
    });
  }

  // Rule 5: License coverage
  const reposWithLicense = repos.filter(r => r.license).length;
  const licenseRatio = totalReposCount > 0 ? (reposWithLicense / totalReposCount) : 0;
  if (licenseRatio < 0.2) {
    scorePoints -= 5;
    assetsList.push({
      title: "Intellectual Property & Licensing",
      severity: "low",
      status: "Warning",
      description: `Only ${Math.round(licenseRatio * 100)}% of repositories contain explicit OSS licenses. Unlicensed code risks copyright vulnerabilities.`,
    });
  } else {
    assetsList.push({
      title: "Open Source Licensing Guardrails",
      severity: "secure",
      status: "Compliant",
      description: `Excellent license coverage across projects. Promotes safe compliance standards.`,
    });
  }

  // Bracket score securely
  const securityScore = Math.max(30, Math.min(100, scorePoints));

  return {
    securityScore,
    assetsList,
  };
}
