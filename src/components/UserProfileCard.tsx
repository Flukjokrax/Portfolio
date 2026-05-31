import { motion } from "motion/react";
import { UserProfile } from "../types";
import { 
  Building2, 
  MapPin, 
  GitBranch, 
  Users, 
  Calendar, 
  FileCode2, 
  ExternalLink 
} from "lucide-react";

interface UserProfileCardProps {
  user: UserProfile;
}

export default function UserProfileCard({ user }: UserProfileCardProps) {
  const formattedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      id="user-profile-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card-github border border-border-github rounded-md p-6 shadow-md overflow-hidden relative font-sans"
    >
      {/* Decorative ambient glowing backdrops matching Elegant Dark theme color scheme */}
      <div id="glow-effect" className="absolute -top-16 -right-16 w-36 h-36 bg-accent-github/5 rounded-full blur-3xl pointer-events-none" />
      <div id="glow-effect-secondary" className="absolute -bottom-16 -left-16 w-36 h-36 bg-success-github/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start relative z-10">
        {/* Avatar block with active system-ready green ring */}
        <div className="relative">
          <img
            id="user-avatar"
            src={user.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256"}
            alt={user.name || user.login}
            referrerPolicy="no-referrer"
            className="w-24 h-24 rounded-full border border-border-github object-cover shadow-sm bg-bg-github"
          />
          <span className="absolute bottom-0 right-0 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-github opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-success-github border border-bg-github"></span>
          </span>
        </div>

        {/* Detailed User Information */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h1 id="user-display-name" className="text-xl font-semibold tracking-tight text-white">
                {user.name || user.login}
              </h1>
              <p id="user-login" className="text-sm text-accent-github font-medium">
                @{user.login}
              </p>
            </div>
            
            <a
              id="github-profile-link"
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#21262d] hover:bg-[#30363d] text-text-github hover:text-white font-semibold text-xs border border-border-github transition duration-150 self-center md:self-start shadow-sm"
            >
              GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* User Bio */}
          <p id="user-bio" className="text-muted-github text-sm mt-3 leading-relaxed max-w-xl">
            {user.bio || "Full-stack developer focused on systems integration, digital security solutions, and workflow automations."}
          </p>

          {/* Quick social stats */}
          <div className="grid grid-cols-3 gap-3 mt-5 bg-bg-github border border-border-github rounded-md p-3 max-w-md mx-auto md:mx-0">
            <div className="text-center">
              <span className="block text-base font-bold text-slate-100 font-mono">
                {user.public_repos}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-github font-semibold">
                Repositories
              </span>
            </div>
            <div className="text-center border-x border-border-github">
              <span className="block text-base font-bold text-slate-100 font-mono">
                {user.followers}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-github font-semibold">
                Followers
              </span>
            </div>
            <div className="text-center">
              <span className="block text-base font-bold text-slate-100 font-mono">
                {user.following}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-github font-semibold">
                Following
              </span>
            </div>
          </div>

          {/* User Meta List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-5 text-xs text-muted-github font-medium border-t border-border-github pt-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-muted-github shrink-0" />
              <span>
                Company: <strong className="text-text-github font-medium">{user.company || "Independent"}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-github shrink-0" />
              <span>
                Location: <strong className="text-text-github font-medium">{user.location || "Remote / Global"}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-github shrink-0" />
              <span>
                Member Since: <strong className="text-text-github font-medium">{formattedDate}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-muted-github shrink-0" />
              <span>
                Core Gists: <strong className="text-text-github font-medium">{user.public_gists} public gists</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
