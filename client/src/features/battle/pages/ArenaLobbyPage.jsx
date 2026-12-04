import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight, Swords, Trophy, Target, Users, Zap } from 'lucide-react';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { useAuth } from '@/features/auth/hooks/useAuth';
import FindMatch from '../components/lobby/FindMatch';
import ChallengePlayer from '../components/lobby/ChallengePlayer';
import QuickMatch from '../components/lobby/QuickMatch';
import PracticeCard from '../components/lobby/PracticeCard';

const panel = "rounded-2xl border border-white/[0.09] bg-[#111d1c]/85 shadow-[0_18px_55px_rgba(0,0,0,.18)] backdrop-blur-xl";

export default function ArenaLobbyPage() {
  const [activeTab, setActiveTab] = useState('quick');
  const { matchmaking, quickMatch, rankedMatch } = useMatchmaking();
  const { user } = useAuth();
  const elo = user?.elo ?? 1200;
  const wins = Number(user?.wins) || 0;
  const totalBattles = Number(user?.totalBattles) || 0;
  const winRate = totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0;
  const playersInQueue = Number(matchmaking?.playersInQueue) || 0;

  const tabs = [
    { id: 'quick', label: 'Quick Match', hint: 'Fast skill-based queue', icon: Zap },
    { id: 'challenge', label: 'Challenge', hint: 'Invite a specific player', icon: Swords },
    { id: 'practice', label: 'Practice', hint: 'Train without rating pressure', icon: Target },
  ];

  return (
    <main className="cc-page-shell min-h-screen px-4 pb-14 pt-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <header className={`${panel} relative mb-6 overflow-hidden p-6 sm:p-8`}>
          <div className="pointer-events-none absolute -right-8 -top-28 h-72 w-72 rounded-full bg-emerald-400/[0.09] blur-3xl"/>
          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="mb-3 font-mono text-[10px] tracking-[.2em] text-emerald-200/70">MATCHMAKING / GLOBAL</p><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Battle <span className="text-emerald-300">Arena</span></h1><p className="mt-2 text-sm text-slate-400">Find an opponent, challenge your limits, and climb the rating ladder.</p></div>
            <Link to="/practice" className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-300/30 hover:text-emerald-200">Open solo practice <ArrowUpRight size={15}/></Link>
          </div>
        </header>

        <section className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {[
            { label: 'Your ELO', value: elo.toLocaleString(), icon: Trophy, note: 'Current rating' },
            { label: 'Battles won', value: wins.toLocaleString(), icon: Swords, note: 'Profile aggregate' },
            { label: 'Win rate', value: `${winRate}%`, icon: Target, note: `${totalBattles} total battles` },
            { label: 'Players in queue', value: playersInQueue.toLocaleString(), icon: Users, note: playersInQueue > 0 ? 'Looking for opponents' : 'Queue is open' },
          ].map(({ label, value, icon: Icon, note }) => (
            <div key={label} className={`${panel} p-4 sm:p-5`}><div className="mb-3 flex items-center justify-between"><span className="text-xs text-slate-400">{label}</span><Icon size={17} className="text-emerald-300"/></div><p className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">{value}</p><p className="mt-1 text-[11px] text-slate-500">{note}</p></div>
          ))}
        </section>

        <section className={`${panel} mb-5 p-2`}>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
            {tabs.map(({ id, label, hint, icon: Icon }) => (
              <button key={id} type="button" onClick={() => setActiveTab(id)} aria-pressed={activeTab === id} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left transition ${activeTab === id ? 'border border-emerald-300/25 bg-emerald-300/[0.10] text-white shadow-[inset_0_0_24px_rgba(16,185,129,.06)]' : 'border border-transparent text-slate-400 hover:bg-white/[0.035] hover:text-white'}`}>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${activeTab === id ? 'bg-emerald-300/15 text-emerald-200' : 'bg-white/[0.04] text-slate-400'}`}><Icon size={19}/></span>
                <span className="min-w-0"><span className="block text-sm font-semibold">{label}</span><span className="mt-0.5 block text-xs text-slate-500">{hint}</span></span>
                {activeTab === id && <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,.8)]"/>}
              </button>
            ))}
          </div>
        </section>

        <section className="grid items-start gap-5 lg:grid-cols-[1.25fr_.75fr]">
          <div className={`${panel} min-w-0 p-5 sm:p-6`}>
            <div className="mb-5 flex items-center justify-between"><div><p className="font-mono text-[10px] tracking-[.16em] text-emerald-200/65">QUEUE CONTROL</p><h2 className="mt-1 text-xl font-semibold">{activeTab === 'quick' ? 'Quick Match' : activeTab === 'challenge' ? 'Challenge a player' : 'Practice session'}</h2></div><span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-2.5 py-1 font-mono text-[10px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/> READY</span></div>
            {activeTab === 'quick' && <QuickMatch onQuickMatch={quickMatch} onRankedMatch={rankedMatch} />}
            {activeTab === 'challenge' && <ChallengePlayer />}
            {activeTab === 'practice' && <PracticeCard />}
          </div>
          <div className="space-y-5">
            <div className={`${panel} p-5`}><div className="mb-4 flex items-center gap-2"><Activity size={17} className="text-emerald-300"/><h3 className="font-semibold">Arena telemetry</h3></div><div className="space-y-3"><div className="flex items-center justify-between text-sm"><span className="text-slate-400">Players in queue</span><span className="font-mono tabular-nums text-white">{playersInQueue}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${Math.min(playersInQueue * 8, 100)}%` }}/></div><p className="text-xs leading-5 text-slate-500">{playersInQueue > 0 ? 'Players are currently waiting for a match.' : 'No players are waiting right now. You can still enter the queue or practice solo.'}</p></div></div>
            <div className={`${panel} p-5`}><div className="mb-3 flex items-center gap-2"><Trophy size={17} className="text-emerald-300"/><h3 className="font-semibold">Improve your rating</h3></div><p className="text-sm leading-6 text-slate-400">Play ranked matches to build a meaningful ELO history. Practice mode stays separate from competitive results.</p><Link to="/leaderboard" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-emerald-200">View leaderboard <ArrowUpRight size={14}/></Link></div>
          </div>
        </section>
      </div>
    </main>
  );
}
