export interface UserProfile {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface Repository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  topics?: string[];
  license?: {
    key: string;
    name: string;
    spdx_id: string;
  } | null;
}

export interface SecurityAsset {
  title: string;
  severity: "critical" | "high" | "medium" | "low" | "secure";
  status: string;
  description: string;
}

export interface DeveloperReport {
  archetype: string;
  summary: string;
  topSkills: string[];
  strengths: string[];
  growthOpportunities: string[];
  archetypeScore: number;
  simulated?: boolean;
}
