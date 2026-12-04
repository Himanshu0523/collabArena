import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Code, ArrowRight, LogOut, Bell } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/arena", label: "Arena" },
  { to: "/problems", label: "Problems" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/tournaments", label: "Tournaments" },
  { to: "/ai-coach", label: "AI Coach" },
];

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const displayName = user?.username || user?.name || user?.email?.split("@")[0] || "Developer";

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-200 ${
      scrolled
        ? "border-white/10 bg-[#091713]/95 shadow-xl shadow-black/20 backdrop-blur-2xl"
        : "border-white/[0.07] bg-[#091713]/85 backdrop-blur-xl"
    }`}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-3 whitespace-nowrap">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,.12)] transition group-hover:border-emerald-300/40">
            <Code size={21} />
          </span>
          <span className="whitespace-nowrap text-[15px] font-bold tracking-tight text-white sm:text-lg">
            Code<span className="text-emerald-300">Collab</span><span className="ml-1 text-slate-300">Arena</span>
          </span>
        </Link>

        {isAuthenticated && (
          <div className="hidden items-center gap-1 rounded-xl border border-white/[0.07] bg-white/[0.025] p-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-[13px] font-medium transition-all ${
                    isActive
                      ? "border border-emerald-300/20 bg-emerald-400/10 text-emerald-200 shadow-[inset_0_0_18px_rgba(16,185,129,.07)]"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}

        <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          {isAuthenticated ? (
            <>
              <button type="button" aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-300 transition hover:border-emerald-300/30 hover:text-emerald-200">
                <Bell size={18} />
              </button>
              <Link to="/settings" aria-label="Settings" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-300 transition hover:border-emerald-300/25 hover:text-emerald-200"><span aria-hidden="true">⚙</span></Link>
              <Link to="/profile" className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] py-1.5 pl-1.5 pr-3 transition hover:border-emerald-300/25">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-300 to-teal-600 text-sm font-bold text-[#06251c]">
                  {displayName.charAt(0).toUpperCase()}
                </span>
                <span className="hidden min-w-0 sm:block">
                  <span className="block max-w-[120px] truncate text-xs font-semibold text-white">{displayName}</span>
                  <span className="block text-[10px] text-emerald-300/80">{user?.elo ?? 1200} ELO</span>
                </span>
              </Link>
              <Link to="/logout" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-200 sm:text-sm">
                <LogOut size={15} /><span>Sign out</span>
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="hidden whitespace-nowrap px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:block">Sign in</Link>
              <Link to="/register" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-emerald-300/30 bg-emerald-400 px-4 py-2.5 text-sm font-bold text-[#05251b] shadow-[0_8px_28px_rgba(16,185,129,.2)] transition hover:-translate-y-0.5 hover:bg-emerald-300">
                Enter Arena <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
