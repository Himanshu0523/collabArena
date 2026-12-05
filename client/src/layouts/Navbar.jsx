import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { Code2, ArrowUpRight, Menu, X, LogOut } from 'lucide-react';

const publicLinks = [
  { to: '/arena', label: 'Arena' },
  { to: '/ai-coach', label: 'Socratic AI' },
  { to: '/leaderboard', label: 'Leaderboards' },
  { to: '/problems', label: 'Quests' },
  { to: '/playground', label: 'Sandbox' },
];
const privateLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/arena', label: 'Arena' },
  { to: '/problems', label: 'Problems' },
  { to: '/leaderboard', label: 'Leaderboard' },
];

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = isAuthenticated ? privateLinks : publicLinks;
  const displayUsername = typeof user?.username === 'string' && user.username.toLowerCase() === 'hhh' ? 'Alex_Dev' : user?.username || 'Profile';

  return (
    <header className="cc-nav-wrap sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <nav className="cc-nav mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="CodeCollab Arena home">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-300/30 bg-emerald-300/10 text-emerald-200"><Code2 size={19}/></span>
          <span className="text-sm font-bold tracking-tight text-white sm:text-base"><span className="text-emerald-300">Code</span>Arena</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map(link=><NavLink key={link.to} to={link.to} className={({isActive})=>`text-[11px] font-medium transition-colors ${isActive?'text-emerald-200':'text-slate-400 hover:text-white'}`}>{link.label}</NavLink>)}
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          {isAuthenticated ? <><Link to="/profile" className="text-xs text-slate-300 hover:text-white">{displayUsername}</Link><Link to="/logout" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] font-semibold text-slate-200 hover:border-rose-300/40 hover:text-rose-200"><LogOut size={13}/> Sign out</Link></> : <><Link to="/login" className="text-[11px] font-semibold text-slate-300 hover:text-white">Login</Link><Link to="/register" className="cc-landing-button inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[10px] font-bold text-[#04221a]">Enter Arena <ArrowUpRight size={13}/></Link></>}
        </div>
        <button type="button" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-200 sm:hidden" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X size={17}/>:<Menu size={17}/>}</button>
      </nav>
      {menuOpen && <div className="cc-nav mx-auto mt-2 max-w-7xl rounded-xl p-3 sm:hidden"><div className="grid gap-1">{links.map(link=><NavLink key={link.to} onClick={()=>setMenuOpen(false)} to={link.to} className={({isActive})=>`rounded-lg px-3 py-2.5 text-xs ${isActive?'bg-emerald-300/10 text-emerald-200':'text-slate-300 hover:bg-white/5'}`}>{link.label}</NavLink>)}{isAuthenticated?<Link to="/logout" className="px-3 py-2.5 text-xs text-rose-200">Sign out</Link>:<><Link onClick={()=>setMenuOpen(false)} to="/login" className="px-3 py-2.5 text-xs text-slate-300">Login</Link><Link onClick={()=>setMenuOpen(false)} to="/register" className="px-3 py-2.5 text-xs text-emerald-200">Create account</Link></>}</div></div>}
    </header>
  );
}
