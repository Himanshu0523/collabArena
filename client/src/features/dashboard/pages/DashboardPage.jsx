import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit,
  Command, Gauge, Keyboard, Swords, Trophy, Zap
} from 'lucide-react';
import { profileApi } from '@/features/profile/api/profileApi';
import { battleAPI } from '@/features/battle/api/battle.api';
import { useMatchmaking } from '@/features/battle/hooks/useMatchmaking';
import CommandPalette from '../components/CommandPalette';

const asNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const getBattleResult = (battle, userId) => {
  const players = Array.isArray(battle?.players) ? battle.players : [];
  const mine = players.find((player) => String(player.userId) === String(userId));
  if (!mine) return 'unknown';
  if (!battle.winner) return 'draw';
  return String(battle.winner) === String(userId) ? 'win' : 'loss';
};

const getOpponent = (battle, userId) => {
  const opponent = (battle?.players || []).find((player) => String(player.userId) !== String(userId));
  return opponent?.username || 'Opponent';
};

const getScore = (battle, userId) => {
  const players = Array.isArray(battle?.players) ? battle.players : [];
  const mine = players.find((player) => String(player.userId) === String(userId));
  const opponent = players.find((player) => String(player.userId) !== String(userId));
  if (!mine || !opponent) return null;
  return { mine: asNumber(mine.score), opponent: asNumber(opponent.score) };
};

const formatRelativeTime = (value) => {
  if (!value) return 'Time unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Time unavailable';
  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
  return Math.floor(seconds / 86400) + 'd ago';
};

function Metric({ label, value, detail, tone = 'text-white', icon: Icon }) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-slate-950/55 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</span>
        {Icon && <Icon size={15} className="text-slate-500" />}
      </div>
      <p className={'mt-3 font-mono text-2xl font-semibold tabular-nums ' + tone}>{value}</p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function BattleLog({ battles, userId, loading, error }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/[0.09] bg-slate-900/65">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">Event stream / 001</p>
          <h2 className="mt-1 text-lg font-semibold text-white">Battle &amp; Event Log</h2>
        </div>
        <span className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-500">LATEST 20</span>
      </div>
      {loading ? (
        <div className="space-y-3 p-5" aria-label="Loading battle history">
          {[0, 1, 2].map((item) => <div key={item} className="h-14 animate-pulse rounded-lg bg-white/[0.035]" />)}
        </div>
      ) : error ? (
        <div className="p-6 text-sm text-rose-300" role="alert">{error}</div>
      ) : battles.length === 0 ? (
        <div className="p-7 text-center">
          <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl border border-violet-300/15 bg-violet-300/[0.06]">
            <Swords size={19} className="text-violet-200" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-white">No verified battles yet</h3>
          <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">Your completed matches will appear here after the battle service records a result.</p>
          <Link to="/arena" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500">Enter the arena <ArrowRight size={14} /></Link>
        </div>
      ) : (
        <div className="divide-y divide-white/[0.06]">
          {battles.map((battle) => {
            const id = battle._id || battle.id;
            const result = getBattleResult(battle, userId);
            const score = getScore(battle, userId);
            const time = battle.endTime || battle.createdAt;
            return (
              <div key={id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-5 py-4 transition hover:bg-white/[0.025] sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-medium text-slate-200">vs {getOpponent(battle, userId)}</span>
                    <span className={result === 'win' ? 'rounded border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-emerald-300' : result === 'loss' ? 'rounded border border-rose-400/20 bg-rose-400/[0.08] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-rose-300' : 'rounded border border-slate-400/20 bg-slate-400/[0.08] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-slate-300'}>{result.toUpperCase()}</span>
                  </div>
                  <p className="mt-1 truncate text-xs text-slate-500">{battle.problem?.title || 'Coding duel'} <span className="px-1 text-slate-700">/</span> {formatRelativeTime(time)}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold tabular-nums text-slate-200">{score ? score.mine + ' — ' + score.opponent : '—'}</p>
                  <p className="mt-1 text-[10px] text-slate-600">SCORE</p>
                </div>
                <div className="hidden min-w-16 text-right sm:block">
                  <p className="font-mono text-xs tabular-nums text-slate-500">ELO Δ —</p>
                  <p className="mt-1 text-[10px] text-slate-600">NOT TRACKED</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function CoachSignal({ latestBattle, latestResult, hasBattles }) {
  if (!hasBattles) {
    return (
      <section className="relative overflow-hidden rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-500/[0.11] via-slate-900/90 to-cyan-500/[0.06] p-5">
        <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 text-violet-200"><BrainCircuit size={17} /><span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">Coach signal / idle</span></div>
          <h3 className="mt-4 text-lg font-semibold text-white">Your next improvement starts with one attempt.</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">Complete a practice problem or a battle first. The coach will use recorded outcomes to suggest a focused next step—no guessed weaknesses.</p>
          <Link to="/problems" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-violet-300/20 bg-violet-300/[0.08] px-4 py-2.5 text-xs font-semibold text-violet-100 transition hover:bg-violet-300/[0.14]">Choose a problem <ArrowRight size={14} /></Link>
        </div>
      </section>
    );
  }

  const problem = latestBattle?.problem?.title || 'your last coding duel';
  const message = latestResult === 'loss'
    ? 'Review the approach and execution from your last match before queuing again.'
    : latestResult === 'win'
      ? 'Review what worked in your last match, then increase the difficulty of your next challenge.'
      : 'Review your last match and identify one improvement before your next attempt.';

  return (
    <section className="relative overflow-hidden rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-500/[0.11] via-slate-900/90 to-cyan-500/[0.06] p-5">
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-2 text-violet-200"><BrainCircuit size={17} /><span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">Coach signal / history-based</span></div>
        <p className="mt-4 text-xs text-slate-500">LATEST MATCH · {latestResult.toUpperCase()}</p>
        <h3 className="mt-1 text-lg font-semibold text-white">{problem}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">{message}</p>
        <p className="mt-3 text-[10px] leading-4 text-slate-600">Rule-based suggestion from recorded match outcome. No inferred algorithmic weakness or generated diagnosis.</p>
        <Link to="/problems" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-violet-300/20 bg-violet-300/[0.08] px-4 py-2.5 text-xs font-semibold text-violet-100 transition hover:bg-violet-300/[0.14]">Open practice problems <ArrowRight size={14} /></Link>
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const { rankedMatch } = useMatchmaking();
  const [stats, setStats] = useState(null);
  const [battles, setBattles] = useState([]);
  const [battleAggregate, setBattleAggregate] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [battlesLoading, setBattlesLoading] = useState(true);
  const [statsError, setStatsError] = useState('');
  const [battlesError, setBattlesError] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    let active = true;
    profileApi.getUserStats()
      .then((response) => {
        const payload = response?.stats || response?.data?.stats || response?.data || response;
        if (active) setStats(payload && typeof payload === 'object' ? payload : {});
      })
      .catch(() => { if (active) setStatsError('Profile telemetry could not be loaded.'); })
      .finally(() => { if (active) setStatsLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    battleAPI.getBattleHistory(1)
      .then((response) => {
        const payload = response?.data || response;
        const list = Array.isArray(payload) ? payload : payload?.battles || [];
        if (active) {
          setBattles(Array.isArray(list) ? list : []);
          setBattleAggregate(payload?.stats && typeof payload.stats === 'object' ? payload.stats : null);
        }
      })
      .catch(() => { if (active) setBattlesError('Battle history is temporarily unavailable.'); })
      .finally(() => { if (active) setBattlesLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === 'Escape') setPaletteOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const userId = user?._id || user?.id;
  const displayName = user?.displayName || user?.name || user?.email?.split('@')[0] || user?.username || 'Developer';
  const normalizedBattles = useMemo(() => battles.filter((battle) => Array.isArray(battle?.players)), [battles]);
  const derived = useMemo(() => {
    const outcomes = normalizedBattles.map((battle) => getBattleResult(battle, userId));
    const wins = outcomes.filter((result) => result === 'win').length;
    const losses = outcomes.filter((result) => result === 'loss').length;
    const draws = outcomes.filter((result) => result === 'draw').length;
    return { wins, losses, draws, count: outcomes.filter((result) => result !== 'unknown').length };
  }, [normalizedBattles, userId]);

  // Prefer the profile aggregate, but never let stale zero aggregates hide
  // completed battles already returned by the authenticated history endpoint.
  const totalBattles = asNumber(battleAggregate?.totalBattles, Math.max(asNumber(stats?.totalBattles), derived.count));
  const wins = asNumber(battleAggregate?.wins, Math.max(asNumber(stats?.wins ?? stats?.battlesWon), derived.wins));
  const losses = asNumber(battleAggregate?.losses, Math.max(asNumber(stats?.losses), derived.losses));
  const winRate = totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0;
  const elo = asNumber(stats?.rating ?? stats?.elo ?? user?.elo, 1200);
  const latestBattle = normalizedBattles[0];
  const latestResult = latestBattle ? getBattleResult(latestBattle, userId) : 'unknown';
  const recentOutcomes = normalizedBattles.slice(0, 5).map((battle) => getBattleResult(battle, userId));
  const momentum = recentOutcomes.filter((result) => result === 'win').length;

  const runRanked = useCallback(() => {
    setPaletteOpen(false);
    rankedMatch();
  }, [rankedMatch]);

  const openRoute = useCallback((path) => {
    setPaletteOpen(false);
    navigate(path);
  }, [navigate]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d19] px-4 pb-12 pt-8 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 premium-grid opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-[18%] h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[110px]" />
      <div className="pointer-events-none absolute right-0 top-80 h-80 w-80 rounded-full bg-cyan-500/[0.05] blur-[100px]" />
      <div className="relative mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3 py-1.5 font-mono text-[9px] font-semibold tracking-[0.16em] text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_9px_rgba(52,211,153,.8)]" />
              ENGINEERING CONTROL ROOM
            </div>
            <h1 className="text-3xl font-bold tracking-[-0.035em] text-white sm:text-4xl">Welcome back, {displayName}.</h1>
            <p className="mt-2 text-sm text-slate-400">Your competitive performance, match signals and next actions.</p>
          </div>
          <button type="button" onClick={() => setPaletteOpen(true)} className="inline-flex items-center justify-between gap-5 rounded-xl border border-white/10 bg-slate-900/75 px-3.5 py-2.5 text-left text-xs text-slate-400 transition hover:border-violet-300/30 hover:text-white sm:min-w-64">
            <span className="inline-flex items-center gap-2"><Command size={14} /> Jump to anything</span>
            <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-1 font-mono text-[10px] text-slate-500">⌘ K</kbd>
          </button>
        </header>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/[0.13] via-slate-900/90 to-slate-900/80 p-5 shadow-[0_20px_70px_rgba(0,0,0,.2)] sm:p-7 lg:col-span-7">
            <div className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: 'linear-gradient(rgba(167,139,250,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,.045) 1px, transparent 1px)', backgroundSize: '34px 34px', maskImage: 'linear-gradient(120deg, black, transparent 85%)' }} />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200"><Gauge size={14} /> Rating telemetry</span>
                <span className="rounded-md border border-white/10 bg-black/15 px-2 py-1 font-mono text-[9px] text-slate-500">PLAYER / {String(userId || 'LOCAL').slice(-6).toUpperCase()}</span>
              </div>
              <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs text-slate-400">Current ELO rating</p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="font-mono text-5xl font-semibold tracking-[-0.06em] tabular-nums text-white sm:text-6xl">{statsLoading ? '—' : elo.toLocaleString()}</span>
                    <span className="font-mono text-[10px] text-slate-500">RATING</span>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">{statsError || (statsLoading ? 'Syncing profile telemetry…' : 'Verified profile aggregate')}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={runRanked} className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:-translate-y-0.5 hover:bg-violet-500"><Zap size={14} /> Queue Ranked</button>
                  <Link to="/practice" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-violet-300/30 hover:bg-white/[0.08]">Practice Solo</Link>
                </div>
              </div>
              <div className="mt-8 border-t border-white/[0.09] pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">Recent match momentum / last 5</span>
                  <span className="font-mono text-[10px] tabular-nums text-slate-400">{momentum} W <span className="text-slate-600">/</span> {recentOutcomes.length} MATCHES</span>
                </div>
                <div className="flex h-8 items-end gap-1.5">
                  {recentOutcomes.length ? recentOutcomes.map((result, index) => <div key={index} title={result} className={'h-full flex-1 rounded-sm ' + (result === 'win' ? 'bg-emerald-400/70' : result === 'loss' ? 'bg-rose-400/65' : 'bg-slate-500/60')} />) : <div className="flex h-8 w-full items-center rounded border border-dashed border-white/10 px-3 font-mono text-[9px] text-slate-600">NO MATCH SIGNALS RECORDED</div>}
                </div>
                <p className="mt-2 text-[10px] text-slate-600">Outcome trend only. Rating delta history is not yet recorded.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <Metric label="Battles played" value={statsLoading && !stats ? '—' : totalBattles.toLocaleString()} detail="Profile aggregate" icon={Swords} />
            <Metric label="Win rate" value={statsLoading && !stats ? '—' : winRate + '%'} detail={wins + ' wins recorded'} tone="text-emerald-300" icon={Trophy} />
            <Metric label="Wins" value={statsLoading && !stats ? '—' : wins.toLocaleString()} detail="Verified victories" tone="text-violet-200" icon={ArrowUpRight} />
            <Metric label="Losses" value={statsLoading && !stats ? '—' : losses.toLocaleString()} detail="Recorded defeats" tone="text-rose-200" icon={ArrowDownRight} />
          </div>

          <div className="lg:col-span-7">
            <BattleLog battles={normalizedBattles} userId={userId} loading={battlesLoading} error={battlesError} />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5">
            <CoachSignal latestBattle={latestBattle} latestResult={latestResult} hasBattles={normalizedBattles.length > 0} />
            <section className="rounded-2xl border border-white/[0.08] bg-slate-900/60 p-5">
              <div className="flex items-center gap-2 text-cyan-200"><Activity size={16} /><span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">Workspace shortcuts</span></div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => openRoute('/arena')} className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs text-slate-300 transition hover:border-violet-300/25 hover:text-white">Battle Arena <ArrowRight size={13} /></button>
                <button onClick={() => openRoute('/problems')} className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs text-slate-300 transition hover:border-violet-300/25 hover:text-white">Problems <ArrowRight size={13} /></button>
                <button onClick={() => openRoute('/leaderboard')} className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs text-slate-300 transition hover:border-violet-300/25 hover:text-white">Leaderboard <ArrowRight size={13} /></button>
                <button onClick={() => openRoute('/profile')} className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs text-slate-300 transition hover:border-violet-300/25 hover:text-white">My profile <ArrowRight size={13} /></button>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-600"><Keyboard size={12} /> Press Ctrl/⌘ + K to open quick jump</p>
            </section>
          </div>
        </section>
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-700">
          <span>CODECOLLAB ARENA / PLAYER TELEMETRY</span>
          <span>STATS: {statsError ? 'DEGRADED' : statsLoading ? 'SYNCING' : 'PROFILE API'} · HISTORY: {battlesError ? 'DEGRADED' : battlesLoading ? 'SYNCING' : 'BATTLE API'}</span>
        </footer>
      </div>
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={openRoute}
        onQueueRanked={runRanked}
      />
    </main>
  );
}
