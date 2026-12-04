import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Code, ArrowRight, LogOut, Bell, Settings } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/arena', label: 'Arena' },
  { to: '/practice', label: 'Practice' },
  { to: '/problems', label: 'Problems' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/ai-coach', label: 'AI Coach' },
];

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayName = user?.username || user?.name || user?.email?.split('@')[0] || 'Developer';

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-200 ${scrolled ? 'border-white/10 bg-[#091713]/95 shadow-xl shadow-black/20 backdrop-blur-2xl' : 'border-white/[0.07] bg-[#091713]/90 backdrop-blur-xl'}`}>
      <div className="mx-auto flex min-h-[72px] max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-3 whitespace-nowrap">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300"><Code size={21} /></span>
          <span className="text-[15px] font-bold tracking-tight text-white sm:text-lg">Code<span className="text-emerald-300">Collab</span><span className="ml-1 text-slate-300">Arena</span></span>
        </Link>
        {isAuthenticated && <div className="order-3 flex w-full flex-wrap items-center gap-1 lg:order-none lg:w-auto lg:flex-1 lg:justify-center">
          {navLinks.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => `rounded-lg px-2.5 py-2 text-xs font-medium transition sm:px-3 sm:text-[13px] ${isActive ? 'border border-emerald-300/20 bg-emerald-400/10 text-emerald-200' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'}`}>{link.label}</NavLink>)}
        </div>}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {isAuthenticated ? <>
            <Link to="/settings" aria-label="Settings" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-300 hover:border-emerald-300/25 hover:text-emerald-200"><Settings size={17} /></Link>
            <Link to="/profile" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] py-1.5 pl-1.5 pr-3 hover:border-emerald-300/25">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-300 to-teal-600 text-sm font-bold text-[#06251c]">{displayName.charAt(0).toUpperCase()}</span>
              <span className="hidden min-w-0 sm:block"><span className="block max-w-[110px] truncate text-xs font-semibold text-white">{displayName}</span><span className="block text-[10px] text-slate-400">My profile</span></span>
            </Link>
            <Link to="/logout" className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-rose-200 sm:text-sm"><LogOut size={15} /><span className="hidden sm:inline">Sign out</span></Link>
          </> : <>
            <Link to="/login" className="hidden px-3 py-2 text-sm text-slate-300 hover:text-white sm:block">Sign in</Link>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400 px-4 py-2.5 text-sm font-bold text-[#05251b] hover:bg-emerald-300">Enter Arena <ArrowRight size={15} /></Link>
          </>}
        </div>
      </div>
    </nav>
  );
}
