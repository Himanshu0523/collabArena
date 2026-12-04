import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2, Swords, Trophy, Target, Activity, Terminal, Sparkles } from 'lucide-react';
import StatsOverview from "../components/StatsOverview";
import RecentBattles from '../components/RecentBattles';
import ActivityFeed from "../components/ActivityFeed";

const panel = "rounded-2xl border border-white/[0.09] bg-[#111d1c]/85 shadow-[0_18px_55px_rgba(0,0,0,.18)] backdrop-blur-xl";

export default function DashboardPage() {
  const { user } = useSelector((state) => state.auth);
  const displayName = user?.username || user?.name || user?.email?.split("@")[0] || "Developer";

  return (
    <main className="cc-page-shell min-h-screen px-4 pb-14 pt-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 font-mono text-[10px] tracking-[.16em] text-emerald-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,.8)]" />
              PLAYER / OVERVIEW
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, <span className="text-emerald-300">{displayName}</span></h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">Your competitive workspace. Review your performance, sharpen your skills, and get back in the arena.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/problems" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-300/30 hover:text-emerald-200"><Code2 size={16}/> Practice problems</Link>
            <Link to="/arena" className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400 px-5 py-3 text-sm font-bold text-[#06251c] shadow-[0_8px_30px_rgba(16,185,129,.18)] transition hover:-translate-y-0.5 hover:bg-emerald-300"><Swords size={16}/> Find a match <ArrowUpRight size={15}/></Link>
          </div>
        </header>

        <section className={`${panel} relative mb-6 overflow-hidden p-5 sm:p-6`}>
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-emerald-400/[0.08] blur-3xl"/>
          <div className="relative mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[.18em] text-emerald-200/65">PERFORMANCE SNAPSHOT</p>
              <h2 className="mt-1 text-lg font-semibold text-white">Your telemetry</h2>
            </div>
            <span className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-1.5 font-mono text-[10px] text-slate-400">LIVE PROFILE DATA</span>
          </div>
          <div className="relative"><StatsOverview /></div>
        </section>

        <section className="mb-6 grid gap-4 lg:grid-cols-[1.45fr_.85fr]">
          <div className={`${panel} relative overflow-hidden p-6 sm:p-7`}>
            <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-emerald-400/[0.07] to-transparent"/>
            <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 font-mono text-[10px] tracking-[.18em] text-emerald-200/70">NEXT MOVE / 001</p>
                <h2 className="max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">Ready to compete?</h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">Jump into a skill-matched coding duel or warm up with a focused practice problem.</p>
              </div>
              <Link to="/arena" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-[#05251b] shadow-[0_0_30px_rgba(16,185,129,.18)] transition hover:-translate-y-0.5 hover:bg-emerald-300">Queue ranked <ArrowUpRight size={16}/></Link>
            </div>
          </div>
          <div className={`${panel} flex items-center gap-4 p-5`}>
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200"><Sparkles size={21}/></div>
            <div><p className="font-mono text-[10px] tracking-[.15em] text-emerald-200/65">COACH SIGNAL</p><h3 className="mt-1 font-semibold text-white">Build your next streak</h3><p className="mt-1 text-xs leading-5 text-slate-400">Complete a practice session to establish a baseline for future insights.</p></div>
          </div>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.25fr_.75fr]">
          <div className={`${panel} min-w-0 p-5 sm:p-6`}>
            <div className="mb-4 flex items-center justify-between"><div><p className="font-mono text-[10px] tracking-[.16em] text-slate-500">MATCH HISTORY</p><h2 className="mt-1 text-lg font-semibold">Recent battles</h2></div><span className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-500">LAST SESSIONS</span></div>
            <RecentBattles />
          </div>
          <div className={`${panel} min-w-0 p-5 sm:p-6`}>
            <div className="mb-4 flex items-center gap-2"><Activity size={17} className="text-emerald-300"/><div><p className="font-mono text-[10px] tracking-[.16em] text-slate-500">EVENT STREAM</p><h2 className="mt-1 text-lg font-semibold">Activity</h2></div></div>
            <ActivityFeed />
          </div>
        </section>
      </div>
    </main>
  );
}
