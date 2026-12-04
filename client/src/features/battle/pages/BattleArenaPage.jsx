import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Wifi, ShieldCheck } from 'lucide-react';
import { useBattle } from '../hooks/useBattle';
import { useBattleTimer } from '../hooks/useBattleTimer';
import CodeEditor from '../components/arena/CodeEditor';
import ProblemPanel from '../components/arena/ProblemPanel';
import PlayerPanel from '../components/arena/PlayerPanel';
import OpponentPanel from '../components/arena/OpponentPanel';
import CountdownTimer from '../components/arena/CountdownTimer';
import BattleChat from '../components/arena/BattleChat';
import SubmitButton from '../components/arena/SubmitButton';

const panel = "min-w-0 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101b1a]/90 shadow-[0_18px_55px_rgba(0,0,0,.22)] backdrop-blur-xl";

export default function BattleArenaPage() {
  const { battleId } = useParams();
  const navigate = useNavigate();
  const { battle, handleCodeChange, submitSolution, leaveBattle } = useBattle(battleId);
  const { formattedTime, isTimeUp } = useBattleTimer(battle.timeRemaining);

  useEffect(() => {
    if (battle.status === 'ended' || isTimeUp) {
      navigate(`/arena/${battleId}/results`);
    }
  }, [battle.status, isTimeUp, battleId, navigate]);

  if (battle.loading) {
    return <div className="grid h-screen place-items-center bg-[#07110f] text-sm text-emerald-100"><div className="flex items-center gap-3 rounded-xl border border-emerald-300/15 bg-[#101b1a] px-5 py-4"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300"/>Connecting to battle session…</div></div>;
  }

  return (
    <main className="cc-page-shell flex min-h-screen flex-col px-3 pb-4 pt-3 text-white sm:px-5 lg:px-6">
      <header className="mx-auto mb-4 flex w-full max-w-[1800px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.09] bg-[#0c1816]/95 px-4 py-3 shadow-lg shadow-black/20 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <button onClick={leaveBattle} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-rose-300/30 hover:text-rose-200"><ArrowLeft size={14}/> Leave</button>
          <div className="min-w-0"><p className="truncate text-sm font-semibold">Live Battle</p><p className="font-mono text-[9px] tracking-[.12em] text-slate-500">SESSION / {String(battleId).slice(0, 10)}</p></div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 font-mono text-[10px] text-emerald-200/70 sm:inline-flex"><Wifi size={13}/> REALTIME SYNC</span>
          <div className="rounded-xl border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5"><CountdownTimer time={formattedTime} isTimeUp={isTimeUp}/></div>
          <SubmitButton onSubmit={submitSolution} disabled={battle.player.submitted}/>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-[1800px] flex-1 gap-4 xl:min-h-[calc(100vh-112px)] xl:grid-cols-[minmax(330px,.88fr)_minmax(0,1.55fr)]">
        <div className="flex min-h-[520px] min-w-0 flex-col gap-4">
          <div className={`${panel} min-h-0 flex-1`}>
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3"><div><p className="font-mono text-[9px] tracking-[.16em] text-emerald-200/60">PROBLEM / STATEMENT</p><p className="mt-1 text-xs font-semibold text-slate-200">Solve the challenge</p></div><span className="rounded-md border border-emerald-300/15 bg-emerald-300/[0.07] px-2 py-1 text-[10px] text-emerald-200">ACTIVE</span></div>
            <div className="min-h-0 p-1"><ProblemPanel problem={battle.problem}/></div>
          </div>
          <div className={`${panel} max-h-[270px] min-h-[190px]`}>
            <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3"><ShieldCheck size={15} className="text-emerald-300"/><span className="text-xs font-semibold">Battle chat & coordination</span></div>
            <div className="h-[210px] min-h-0"><BattleChat messages={battle.messages}/></div>
          </div>
        </div>

        <div className={`${panel} flex min-h-[620px] min-w-0 flex-col`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.015] px-4 py-3">
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3"><PlayerPanel player={battle.player}/><span className="mx-2 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] font-mono text-[10px] text-slate-400">VS</span><OpponentPanel opponent={battle.opponent}/></div>
            <span className="rounded-md border border-emerald-300/15 bg-emerald-300/[0.06] px-2 py-1 font-mono text-[9px] text-emerald-200">1V1 MATCH</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col bg-[#0b1111]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-300"/><span className="font-mono text-xs text-slate-300">solution.{battle.player.language === 'cpp' ? 'cpp' : battle.player.language}</span></div><span className="font-mono text-[9px] text-slate-500">AUTOSAVE / ENABLED</span></div>
            <div className="min-h-[420px] flex-1"><CodeEditor code={battle.player.code} language={battle.player.language} onChange={handleCodeChange} readOnly={battle.player.submitted}/></div>
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-[#0d1917] px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-4 text-slate-400"><span>Language: <strong className="text-slate-200">{battle.player.language}</strong></span><span>Progress: <strong className="font-mono tabular-nums text-emerald-200">{battle.player.progress}%</strong></span></div>
            <span className={`rounded-md px-2.5 py-1 text-[10px] font-semibold ${battle.player.submitted ? 'bg-emerald-300/10 text-emerald-200' : 'bg-white/[0.06] text-slate-400'}`}>{battle.player.submitted ? 'SUBMITTED' : 'DRAFTING'}</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
