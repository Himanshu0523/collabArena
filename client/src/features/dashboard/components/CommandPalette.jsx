import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, Swords, Trophy, Code2, UserRound, X } from 'lucide-react';

const commands = [
  { id: 'arena', label: 'Battle Arena', detail: 'Enter live matchmaking', path: '/arena', icon: Swords, keywords: 'battle match queue ranked' },
  { id: 'problems', label: 'Problems', detail: 'Practice algorithms and data structures', path: '/problems', icon: Code2, keywords: 'practice solve coding' },
  { id: 'leaderboard', label: 'Leaderboard', detail: 'Compare competitive ratings', path: '/leaderboard', icon: Trophy, keywords: 'rank elo scores' },
  { id: 'profile', label: 'My Profile', detail: 'View your account and skills', path: '/profile', icon: UserRound, keywords: 'account settings' }
];

export default function CommandPalette({ open, onClose, onNavigate, onQueueRanked }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    inputRef.current?.focus();
    return undefined;
  }, [open]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter((command) =>
      (command.label + ' ' + command.detail + ' ' + command.keywords).toLowerCase().includes(normalized)
    );
  }, [query]);

  if (!open) return null;

  const run = (command) => {
    if (command === 'ranked') onQueueRanked();
    else onNavigate(command.path);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/75 px-4 pt-[14vh] backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-label="Quick jump command palette" className="w-full max-w-lg overflow-hidden rounded-2xl border border-violet-300/20 bg-[#0d1322] shadow-[0_30px_100px_rgba(0,0,0,.65)]">
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
          <Search size={17} className="shrink-0 text-violet-300" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Escape') onClose(); if (event.key === 'Enter' && filtered[0]) run(filtered[0]); }}
            placeholder="Jump to a destination…"
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
          />
          <button type="button" onClick={onClose} aria-label="Close command palette" className="rounded-md p-1.5 text-slate-500 transition hover:bg-white/5 hover:text-white"><X size={16} /></button>
        </div>
        <div className="p-2">
          <p className="px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-600">Navigation</p>
          {filtered.map((command, index) => {
            const Icon = command.icon;
            return (
              <button key={command.id} type="button" onClick={() => run(command)} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-violet-300/[0.08] focus:bg-violet-300/[0.08] focus:outline-none">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.035] text-violet-200"><Icon size={16} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-slate-200">{command.label}</span><span className="mt-0.5 block truncate text-xs text-slate-500">{command.detail}</span></span>
                {index === 0 && <span className="font-mono text-[9px] text-slate-600">ENTER</span>}
                <ArrowRight size={14} className="text-slate-600" />
              </button>
            );
          })}
          {filtered.length === 0 && <p className="px-3 py-6 text-center text-xs text-slate-500">No destinations match “{query}”.</p>}
          <div className="my-2 border-t border-white/[0.07]" />
          <button type="button" onClick={() => run('ranked')} className="flex w-full items-center gap-3 rounded-xl border border-violet-300/15 bg-violet-300/[0.06] px-3 py-3 text-left transition hover:bg-violet-300/[0.11]">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-500/15 text-violet-200"><Swords size={16} /></span>
            <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-violet-100">Queue Ranked</span><span className="mt-0.5 block text-xs text-slate-500">Start ranked matchmaking now</span></span>
            <ArrowRight size={14} className="text-violet-300" />
          </button>
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-3 font-mono text-[9px] text-slate-600"><span>CODECOLLAB / QUICK JUMP</span><span>ESC TO CLOSE · ENTER TO OPEN</span></div>
      </section>
    </div>
  );
}
