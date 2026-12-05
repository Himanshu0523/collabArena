import { Link } from 'react-router-dom';
import { Code2, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="cc-footer relative overflow-hidden border-t border-emerald-300/15 px-4 pb-8 pt-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div><Link to="/" className="inline-flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-300/30 bg-emerald-300/10 text-emerald-200"><Code2 size={20}/></span><span className="font-bold text-white">Code<span className="text-emerald-300">Arena</span></span></Link><p className="mt-4 max-w-xs text-xs leading-6 text-slate-500">A competitive coding space for developers who learn by building, solving, and improving together.</p></div>
          <div><h3 className="mb-4 font-mono text-[9px] tracking-[.18em] text-emerald-300">PRODUCT</h3><div className="grid gap-2.5 text-xs text-slate-400"><Link to="/arena" className="hover:text-white">Arena</Link><Link to="/problems" className="hover:text-white">Problems</Link><Link to="/leaderboard" className="hover:text-white">Leaderboard</Link><Link to="/ai-coach" className="hover:text-white">AI Coach</Link></div></div>
          <div><h3 className="mb-4 font-mono text-[9px] tracking-[.18em] text-emerald-300">NAVIGATION</h3><div className="grid gap-2.5 text-xs text-slate-400"><Link to="/dashboard" className="hover:text-white">Dashboard</Link><Link to="/playground" className="hover:text-white">Sandbox</Link><Link to="/login" className="hover:text-white">Login</Link><Link to="/register" className="hover:text-white">Create account</Link></div></div>
          <div><h3 className="mb-4 font-mono text-[9px] tracking-[.18em] text-emerald-300">RESOURCES</h3><div className="grid gap-2.5 text-xs text-slate-400"><a href="#features" className="hover:text-white">Platform overview</a><a href="https://github.com/Himanshu0523/collabArena" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-200"><Code2 size={14}/> GitHub repository <ArrowUpRight size={12}/></a></div></div>
        </div>
        <div className="mt-9 flex flex-col justify-between gap-4 border-t border-white/[.07] pt-6 sm:flex-row sm:items-center"><div className="flex flex-wrap items-center gap-3 text-xs"><span className="text-slate-500">Your next session starts here</span><Link to="/login" className="rounded-md border border-white/10 px-3 py-2 font-medium text-slate-200 transition hover:border-emerald-300/40 hover:text-emerald-200">Log in</Link><Link to="/register" className="rounded-md bg-emerald-300 px-3 py-2 font-semibold text-slate-950 transition hover:bg-emerald-200">Create account <ArrowUpRight size={12} className="ml-1 inline"/></Link></div></div>
        <div className="mt-5 flex flex-col justify-between gap-3 border-t border-white/[.07] pt-5 text-[10px] text-slate-600 sm:flex-row"><span>© 2026 CodeArena AI</span><span className="font-mono tracking-wider">BUILD · COMPETE · IMPROVE</span></div>
      </div>
    </footer>
  );
}
