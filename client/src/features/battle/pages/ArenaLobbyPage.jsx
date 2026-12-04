// features/battle/pages/ArenaLobbyPage.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { useAuth } from '@/features/auth/hooks/useAuth';
import FindMatch from '../components/lobby/FindMatch';
import ChallengePlayer from '../components/lobby/ChallengePlayer';
import QuickMatch from '../components/lobby/QuickMatch';
import PracticeCard from '../components/lobby/PracticeCard';

const modes = [
  { id: 'quick', label: 'Quick Match', description: 'Fast casual pairing' },
  { id: 'ranked', label: 'Ranked Match', description: 'Compete for ELO' },
  { id: 'practice', label: 'Practice', description: 'Train solo' }
];

export default function ArenaLobbyPage() {
  const [activeTab, setActiveTab] = useState('quick');
  const { matchmaking, quickMatch, rankedMatch } = useMatchmaking();
  const { user } = useAuth();

  const elo = Number(user?.elo ?? 1200);
  const wins = Number(user?.wins ?? 0);
  const totalBattles = Number(user?.totalBattles ?? 0);
  const winRate = totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0;
  const queueCount = Number(matchmaking?.playersInQueue ?? 0);

  return (
    <div className="min-h-screen bg-transparent px-4 py-8 text-white sm:p-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-teal-500/[0.06] p-6 shadow-2xl shadow-black/20 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">Competitive coding • Real-time duels</p>
            <h1 className="bg-gradient-to-r from-blue-300 via-emerald-300 to-emerald-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">Battle Arena</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">Challenge coders worldwide, climb the rankings, or sharpen your skills solo.</p>
          </div>
          <Link to="/practice" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:border-emerald-400/40 hover:bg-slate-700">
            <span aria-hidden="true">◎</span> Solo practice <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <section aria-label="Player statistics" className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-lg shadow-black/10">
            <p className="text-sm text-gray-400">Your ELO</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-blue-300">{elo.toLocaleString()}</p>
            <p className="mt-1 text-xs text-gray-500">Current rating</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
            <p className="text-sm text-gray-400">Battles won</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-300">{wins}</p>
            <p className="mt-1 text-xs text-gray-500">Verified wins</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
            <p className="text-sm text-gray-400">Win rate</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-300">{winRate}%</p>
            <p className="mt-1 text-xs text-gray-500">Across {totalBattles} battles</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className={queueCount > 0 ? 'h-2 w-2 rounded-full bg-emerald-400' : 'h-2 w-2 rounded-full bg-amber-400'} />
              Players in queue
            </div>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-amber-200">{queueCount}</p>
            <p className="mt-1 text-xs text-gray-500">{queueCount > 0 ? 'Players currently queued' : 'Queue open • Solo practice available'}</p>
          </div>
        </section>

        <section className="mb-6">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Choose your format</p>
              <h2 className="mt-1 text-lg font-semibold text-white">Select a game mode</h2>
            </div>
            <Link to="/practice" className="text-sm text-emerald-300 transition hover:text-emerald-200">Explore problem practice ↗</Link>
          </div>
          <div role="tablist" aria-label="Arena game modes" className="grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-slate-950/60 p-2 sm:grid-cols-3">
            {modes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={activeTab === mode.id}
                onClick={() => setActiveTab(mode.id)}
                className={activeTab === mode.id ? 'rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-left text-white shadow-lg shadow-emerald-950/30' : 'rounded-xl border border-transparent px-4 py-3 text-left text-gray-400 transition hover:bg-white/5 hover:text-gray-200'}
              >
                <span className="block text-sm font-semibold">{mode.label}</span>
                <span className="mt-0.5 block text-xs text-gray-500">{mode.description}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {activeTab === 'quick' && (
            <>
              <QuickMatch mode="quick" onQuickMatch={quickMatch} onRankedMatch={rankedMatch} />
              <FindMatch matchmaking={matchmaking} mode="quick" />
            </>
          )}
          {activeTab === 'ranked' && (
            <>
              <QuickMatch mode="ranked" onQuickMatch={quickMatch} onRankedMatch={rankedMatch} />
              <FindMatch matchmaking={matchmaking} mode="ranked" />
            </>
          )}
          {activeTab === 'practice' && <PracticeCard />}
        </div>

        {(activeTab === 'quick' || activeTab === 'ranked') && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/50 px-5 py-4">
            <div>
              <p className="text-sm font-medium text-white">Want to face a specific opponent?</p>
              <p className="mt-1 text-xs text-gray-500">Send a direct challenge by username.</p>
            </div>
            <button type="button" onClick={() => setActiveTab('challenge')} className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-gray-300 transition hover:border-emerald-400/40 hover:text-white">Challenge a player</button>
          </div>
        )}
        {activeTab === 'challenge' && (
          <div className="mt-6">
            <ChallengePlayer />
            <button type="button" onClick={() => setActiveTab('quick')} className="mt-3 text-sm text-gray-400 hover:text-white">← Back to match modes</button>
          </div>
        )}

        <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900/65 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Match history</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Recent Battles</h2>
              <p className="mt-1 text-sm text-gray-400">Your completed matches will appear here when battle history is available.</p>
            </div>
            <Link to="/problems" className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500">Start with a problem <span className="ml-2">→</span></Link>
          </div>
          <div className="mt-5 flex items-center gap-4 rounded-xl border border-dashed border-white/10 bg-slate-950/40 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-xl text-emerald-300">⚔</span>
            <div>
              <p className="text-sm font-medium text-gray-200">No completed battles to show yet</p>
              <p className="mt-1 text-xs leading-5 text-gray-500">Join Quick Match or Ranked Match to start building your match history.</p>
            </div>
          </div>
        </section>
        {matchmaking?.error && <p role="alert" className="mt-4 rounded-xl border border-rose-400/20 bg-rose-500/10 p-3 text-sm text-rose-200">{matchmaking.error}</p>}
      </div>
    </div>
  );
}
