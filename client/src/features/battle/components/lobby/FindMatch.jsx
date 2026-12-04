import Card from '@/shared/components/Card/Card';
import { useEffect, useState } from 'react';
import { useQueueStatus } from '../../hooks/useQueueStatus';

export default function FindMatch({ matchmaking, mode = 'quick' }) {
  const { formatQueueTime } = useQueueStatus();
  const searching = matchmaking?.queueStatus === 'searching';
  const playersInQueue = Number(matchmaking?.playersInQueue ?? 0);
  const estimatedWait = Number(matchmaking?.estimatedWait ?? 0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!searching) {
      setElapsed(0);
      return undefined;
    }

    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [searching]);

  const statusLabel = matchmaking?.queueStatus === 'error'
    ? 'Connection issue'
    : searching ? 'Searching' : matchmaking?.queueStatus === 'timeout' ? 'Timed out' : 'Ready';

  return (
    <Card className="relative overflow-hidden">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Live telemetry</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Matchmaking status</h3>
          <p className="mt-1 text-sm text-gray-400">Queue availability and search progress</p>
        </div>
        <span className={searching ? 'mt-1 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300' : 'mt-1 inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/70 px-3 py-1 text-xs font-medium text-slate-300'}>
          <span className={searching ? 'h-2 w-2 animate-pulse rounded-full bg-emerald-400' : 'h-2 w-2 rounded-full bg-slate-400'} />
          {statusLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-xs text-gray-400">Players in queue</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">{playersInQueue}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-xs text-gray-400">{searching ? 'Time searching' : 'Estimated wait'}</p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-white">
            {searching ? 'Searching... ' + formatQueueTime(elapsed) : estimatedWait > 0 ? '~' + formatQueueTime(estimatedWait) + ' avg' : 'Ready to queue'}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <span className="text-gray-400">{mode === 'ranked' ? 'Ranked ELO bracket' : 'Match type'}</span>
        <span className="font-mono font-semibold tabular-nums text-indigo-300">{mode === 'ranked' ? '±200' : 'Casual'}</span>
      </div>
      {matchmaking?.error && <p role="alert" className="mt-3 text-sm text-rose-300">{matchmaking.error}</p>}
      {matchmaking?.queueStatus === 'timeout' && <p className="mt-3 text-sm text-amber-300">No opponent was found. You can safely retry the queue.</p>}
      {matchmaking?.queueStatus === 'error' && <p className="mt-3 text-sm text-rose-300">Matchmaking connection is unavailable. Check the service and try again.</p>}
    </Card>
  );
}
