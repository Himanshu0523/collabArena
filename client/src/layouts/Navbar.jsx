import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ArrowRight, Braces, Code2, LayoutDashboard, Menu, Swords, Trophy, X,
} from "lucide-react";

const navLinks = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/arena", label: "Arena", icon: Swords },
  { to: "/problems", label: "Problems", icon: Braces },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

const linkClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-violet-400/10 text-violet-200"
      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
  }`;

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const displayName = user?.displayName || user?.username || user?.name || "Developer";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#090d17]/85 backdrop-blur-2xl">
      <nav className="app-container flex h-[72px] items-center justify-between gap-4" aria-label="Main navigation">
        <Link to="/" className="group flex shrink-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-[14px] border border-violet-300/20 bg-gradient-to-br from-violet-500/25 to-cyan-400/10 text-violet-200 shadow-lg shadow-violet-950/40 transition-transform group-hover:scale-105">
            <Code2 size={21} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-wide text-white">CodeCollab <span className="text-violet-300">Arena</span></span>
            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[.2em] text-slate-500">Compete. Improve. Repeat.</span>
          </span>
        </Link>

        {isAuthenticated && (
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={linkClass}>
                <Icon size={15} strokeWidth={1.9} />
                {label}
              </NavLink>
            ))}
          </div>
        )}

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.035] py-1.5 pl-1.5 pr-3 transition-colors hover:border-violet-300/30 hover:bg-white/[0.06]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">{initial}</span>
                <span className="max-w-32 truncate text-sm font-medium text-slate-200">{displayName}</span>
              </Link>
              <Link to="/logout" className="rounded-xl border border-white/10 px-3.5 py-2 text-sm font-medium text-slate-400 transition-colors hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-200">
                Sign out
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white">Sign in</Link>
              <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-violet-100">
                Create account <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:bg-white/[0.06] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/[0.07] bg-[#0b1020] px-4 py-4 shadow-2xl md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {isAuthenticated ? navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={linkClass} onClick={() => setMenuOpen(false)}>
                <Icon size={16} /> {label}
              </NavLink>
            )) : (
              <>
                <Link to="/#features" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm text-slate-300 hover:bg-white/5">Explore features</Link>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm text-slate-300 hover:bg-white/5">Sign in</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="rounded-xl bg-violet-500 px-3 py-3 text-sm font-semibold text-white">Create account</Link>
              </>
            )}
            {isAuthenticated && <Link to="/logout" onClick={() => setMenuOpen(false)} className="mt-2 rounded-xl border border-rose-400/20 px-3 py-3 text-sm text-rose-200">Sign out</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
