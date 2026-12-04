import { motion } from 'framer-motion';
import { ArrowUpRight, Braces, GitBranch, Radio, ShieldCheck, Sparkles, Trophy, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const modules = [
  { icon: Radio, title: 'Live duels', detail: 'Real-time 1v1 coding', tone: 'text-cyan-300 bg-cyan-400/10' },
  { icon: Trophy, title: 'Ranked ladder', detail: 'ELO-powered competition', tone: 'text-amber-300 bg-amber-400/10' },
  { icon: Sparkles, title: 'AI code coach', detail: 'Actionable post-match feedback', tone: 'text-violet-300 bg-violet-400/10' },
];

export default function ProductShowcase() {
  return (
    <section className="relative z-10 px-4 pb-20 sm:pb-28" aria-labelledby="showcase-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
            Built for competitive builders
          </p>
          <h2 id="showcase-title" className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Your next breakthrough
            <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">starts in the arena.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
            Move beyond isolated practice. Sharpen your problem-solving under pressure, learn from every match, and build a track record that reflects how you code.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-cyan-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              Enter the arena <ArrowUpRight size={16} />
            </Link>
            <Link to="/problems" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-300/30 hover:bg-white/[0.06] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              Explore problems
            </Link>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {modules.map(({ icon: Icon, title, detail, tone }) => (
              <div key={title} className="flex items-start gap-3">
                <span className={`rounded-lg p-2 ${tone}`}><Icon size={16} /></span>
                <span><strong className="block text-sm text-slate-200">{title}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{detail}</span></span>
              </div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 24, rotateX: 4 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative mx-auto w-full max-w-2xl [perspective:1200px]">
          <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/20 via-cyan-400/10 to-fuchsia-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/95 shadow-[0_35px_100px_-35px_rgba(34,211,238,0.28)]">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div className="flex items-center gap-2"><span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400"/><i className="h-2.5 w-2.5 rounded-full bg-amber-300"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></span><span className="ml-2 text-xs font-medium text-slate-400">arena / live-match.jsx</span></div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300"><Radio size={11}/> Match preview</span>
            </div>
            <div className="grid md:grid-cols-[1fr_0.72fr]">
              <div className="border-b border-white/[0.08] p-5 md:border-b-0 md:border-r">
                <div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Problem 014</p><h3 className="mt-1 text-lg font-bold text-white">Merge intervals</h3></div><span className="rounded-md bg-amber-400/10 px-2 py-1 text-[10px] font-semibold text-amber-200">MEDIUM</span></div>
                <div className="rounded-xl border border-white/[0.07] bg-[#070c17] p-4 font-mono text-xs leading-7 text-slate-300">
                  <div><span className="text-violet-300">function</span> <span className="text-cyan-200">mergeIntervals</span>(intervals) {'{'}</div>
                  <div className="pl-4 text-slate-500">// sort by starting point</div>
                  <div className="pl-4"><span className="text-violet-300">const</span> sorted = [...intervals].<span className="text-cyan-200">sort</span>();</div>
                  <div className="pl-4"><span className="text-violet-300">const</span> merged = [];</div>
                  <div className="pl-4"><span className="text-violet-300">for</span> (<span className="text-violet-300">const</span> range <span className="text-violet-300">of</span> sorted) {'{'}</div>
                  <div className="pl-8 text-emerald-300">// merge overlapping ranges</div>
                  <div className="pl-4">{'}'}</div>
                  <div className="pl-4"><span className="text-violet-300">return</span> merged;</div>
                  <div>{'}'}</div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500"><GitBranch size={13}/> JavaScript <span className="ml-auto">Autosaved just now</span></div>
              </div>
              <div className="space-y-5 p-5">
                <div><div className="mb-3 flex items-center justify-between"><span className="text-xs font-semibold text-slate-300">Head-to-head</span><span className="text-[10px] text-slate-500">ROUND 02</span></div>
                  {[{name:'You',elo:'1,842',score:78,initial:'Y',color:'from-cyan-400 to-blue-500'},{name:'Opponent',elo:'1,816',score:62,initial:'O',color:'from-violet-400 to-fuchsia-500'}].map(p=><div key={p.name} className="mb-4"><div className="mb-2 flex items-center gap-2"><span className={`grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br ${p.color} text-[10px] font-black text-slate-950`}>{p.initial}</span><span className="text-xs font-semibold text-slate-200">{p.name}</span><span className="ml-auto font-mono text-[10px] text-slate-400">{p.elo}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full rounded-full bg-gradient-to-r ${p.color}`} style={{width:`${p.score}%`}}/></div></div>)}
                </div>
                <div className="rounded-xl border border-cyan-300/15 bg-cyan-300/[0.06] p-3"><div className="flex items-center gap-2 text-xs font-semibold text-cyan-100"><ShieldCheck size={14}/> Fair-play protected</div><p className="mt-1.5 text-[11px] leading-5 text-slate-400">Focused sessions, transparent rules, and skill-based matchmaking.</p></div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"><div className="flex items-center gap-2 text-xs font-semibold text-slate-200"><Zap size={14} className="text-amber-300"/> Performance insight</div><p className="mt-1.5 text-[11px] leading-5 text-slate-500">Review complexity, edge cases, and your next improvement after each match.</p></div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-white/[0.025] px-5 py-3"><span className="flex items-center gap-2 text-[11px] text-slate-400"><Users size={13}/> Collaborate. Compete. Improve.</span><span className="flex items-center gap-1.5 text-[11px] font-semibold text-cyan-200"><Braces size={13}/> CodeCollab Arena</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
