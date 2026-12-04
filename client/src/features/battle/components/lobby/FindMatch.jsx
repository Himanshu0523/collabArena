import Card from '@/shared/components/Card/Card';
import { useQueueStatus } from '../../hooks/useQueueStatus';

export default function FindMatch({ matchmaking }) {
  const { formatQueueTime } = useQueueStatus();
  const searching = matchmaking?.queueStatus === 'searching';
  const playersInQueue = Number(matchmaking?.playersInQueue ?? 0);
  const estimatedWait = Number(matchmaking?.estimatedWait ?? 0);

  return (
    <Card className="relative overflow-hidden">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Live telemetry</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Matchmaking status</h3>
          <p className="mt-1 text-sm text-gray-400">Queue availability and search progress</p>
        </div>
        <span className={`mt-1 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${searching ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-slate-600 bg-slate-800/70 text-slate-300'}`}>
          <span className={`h-2 w-2 rounded-full ${searching ? 'animate-pulse bg-emerald-400' : 'bg-slate-400'}`} />
          {searching ? 'Searching' : 'Ready'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/8 bg-slate-950/50 p-4">
          <p className="text-xs text-gray-400">Players in queue</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">{playersInQueue}</p>
        </div>
        <div className="rounded-xl border border-white/8 bg-slate-950/50 p-4">
          <p className="text-xs text-gray-400">{searching ? 'Time searching' : 'Estimated wait'}</p>
          <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-white">
            {searching ? formatQueueTime(Number(matchmaking?.queueTime ?? 0)) : estimatedWait > 0 ? `~${formatQueueTime(estimatedWait)}` : 'Ready to queue'}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <span className="text-gray-400">Ranked ELO bracket</span>
        <span className="font-mono tabular-nums font-semibold text-indigo-300">±200</span>
      </div>
      {matchmaking?.error && <p role="alert" className="mt-3 text-sm text-rose-300">{matchmaking.error}</p>}
    </Card>
  );
}
