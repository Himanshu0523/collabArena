import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Code, ArrowUpRight } from "lucide-react";

const navLinks = [
  { to: "/arena", label: "Arena" },
  { to: "/problems", label: "Problems" },
  { to: "/leaderboard", label: "Leaderboard" },
];

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav aria-label="Main navigation" className="mx-auto flex h-[58px] max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/[0.14] bg-slate-900/75 px-3 shadow-[0_12px_45px_rgba(0,0,0,.22)] backdrop-blur-2xl sm:px-5">
        <Link to="/" className="group flex min-w-0 shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label="CodeCollab Arena home">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-200/25 bg-emerald-300/10 text-emerald-200 shadow-[0_0_22px_rgba(52,211,153,.13)] transition group-hover:bg-emerald-300/15">
            <Code size={19} strokeWidth={2.5} />
          </span>
          <span className="text-[15px] font-bold tracking-[-.035em] text-white sm:text-base">CodeCollab <span className="font-medium text-slate-300">Arena</span></span>
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {isAuthenticated && <NavLink to="/dashboard" className={({isActive}) => `text-sm transition-colors ${isActive ? "text-emerald-200" : "text-slate-300 hover:text-white"}`}>Dashboard</NavLink>}
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={({isActive}) => `relative py-5 text-sm transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-emerald-300 after:transition-transform ${isActive ? "text-white after:scale-x-100" : "text-slate-300 after:scale-x-0 hover:text-white"}`}>
              {link.label}
            </NavLink>
          ))}
          <a href="/#features" className="text-sm text-slate-300 transition-colors hover:text-white">Features</a>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isAuthenticated && <span className="hidden max-w-28 truncate text-xs text-slate-400 lg:block">{user?.username || "Developer"}</span>}
          <Link to="/arena" className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-200/30 bg-gradient-to-r from-emerald-400 to-teal-300 px-3.5 text-xs font-bold text-[#062019] shadow-[0_7px_24px_rgba(16,185,129,.2)] transition hover:-translate-y-0.5 hover:brightness-105 sm:px-4 sm:text-sm">
            Enter Arena <ArrowUpRight size={15}/>
          </Link>
        </div>
      </nav>
    </header>
  );
}
