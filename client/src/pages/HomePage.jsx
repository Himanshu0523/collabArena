import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Swords, Trophy, BrainCircuit, ChartNoAxesCombined,
  Code2, Users, ShieldCheck, Zap, Terminal, Radio, Sparkles, ChevronRight,
  Activity, Clock3, Check, Github, Menu, X, Braces, Globe2
} from 'lucide-react';

const features = [
  { icon: Swords, title: '1v1 Matchmaking', copy: 'Find a worthy opponent and solve the same problem in a live head-to-head session.', tone: 'mint' },
  { icon: Trophy, title: 'Weekly Tournaments', copy: 'Compete through structured brackets and build a visible competitive record.', tone: 'mint' },
  { icon: BrainCircuit, title: 'AI Socratic Coach', copy: 'Get guided hints and reasoning prompts without having the solution handed to you.', tone: 'violet' },
  { icon: ChartNoAxesCombined, title: 'Rich Insights', copy: 'Review submissions, problem-solving patterns, and performance after each session.', tone: 'mint' },
  { icon: Code2, title: '30+ Languages', copy: 'Practice in the language that fits your workflow, from C++ and Python to Rust and Go.', tone: 'mint' },
  { icon: Users, title: 'Guilds & Teams', copy: 'Build a crew, practice together, and bring a shared competitive identity to the arena.', tone: 'mint' },
];

const steps = [
  { n: '01', title: 'Create Profile', copy: 'Set up your developer identity and choose the languages you want to use.' },
  { n: '02', title: 'Matchmake', copy: 'Enter the queue and find a compatible opponent for your next challenge.' },
  { n: '03', title: 'Clash', copy: 'Solve, submit, review the outcome, and take the next step in your progress.' },
];

function SectionHeading({ eyebrow, tag, title, copy }) {
  return (
    <div className="mb-8 max-w-2xl">
      <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-emerald-300/80">
        <span>{eyebrow}</span>
        {tag && <span className="rounded border border-emerald-300/25 bg-emerald-300/[.08] px-2 py-1 text-emerald-200">{tag}</span>}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">{title}</h2>
      {copy && <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">{copy}</p>}
    </div>
  );
}

function MiniBars() {
  return <div className="flex h-16 items-end gap-1.5">{[24,38,30,49,42,58,36,64,48,57,72,54,82,63,91,70,60,84,68,96].map((h,i)=><span key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-emerald-500/30 to-emerald-300" style={{height:h+'%'}} />)}</div>;
}

function HeroConsole() {
  return (
    <div className="relative mx-auto w-full max-w-[590px] [perspective:1200px]">
      <div className="absolute -inset-10 rounded-full bg-emerald-400/10 blur-[80px]" />
      <div className="absolute -right-4 top-2 z-0 hidden rounded-xl border border-emerald-200/15 bg-[#102b2c]/90 px-4 py-2 font-mono text-[10px] text-emerald-100/80 shadow-xl sm:block">◉ Typing timeline</div>
      <div className="relative z-10 rotate-[2deg] rounded-[24px] border border-emerald-200/30 bg-[#102526]/90 p-3 shadow-[0_30px_90px_rgba(0,0,0,.55),0_0_45px_rgba(16,185,129,.12)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3">
          <div><p className="font-mono text-[9px] tracking-[.2em] text-emerald-300/70">CODECOLLAB / MATCH PREVIEW</p><h3 className="mt-1 text-lg font-semibold text-white">1v1 Clash View</h3></div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[9px] text-emerald-200">PREVIEW</span>
        </div>
        <div className="grid gap-3 p-2 sm:grid-cols-[1fr_.82fr]">
          <div className="rounded-xl border border-white/10 bg-[#09191d]/80 p-3">
            <div className="mb-3 flex items-center justify-between"><span className="text-xs font-medium text-slate-200">Active leaderboard</span><span className="font-mono text-[9px] text-slate-500">ROUND 01</span></div>
            {[76,62,88,54].map((w,i)=><div key={i} className="mb-3 flex items-center gap-2"><span className="w-3 font-mono text-[10px] text-slate-500">{i+1}</span><div className="h-2 flex-1 rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" style={{width:w+'%'}} /></div></div>)}
            <div className="mt-5 rounded-lg border border-emerald-300/15 bg-emerald-300/[.04] p-3"><div className="mb-2 flex items-center justify-between text-[10px] text-slate-400"><span>Submission activity</span><span className="text-emerald-300">SIMULATED UI</span></div><MiniBars /></div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="grid flex-1 place-items-center rounded-xl border border-emerald-300/20 bg-[#071719] p-4 text-center">
              <div><div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-[5px] border-emerald-400/80 shadow-[0_0_35px_rgba(16,185,129,.24)]"><span className="font-mono text-2xl font-semibold text-white">04:12</span></div><p className="mt-3 text-[10px] uppercase tracking-[.16em] text-emerald-200/70">Match timer preview</p></div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0a1c20] p-3"><div className="mb-2 flex justify-between text-[10px]"><span className="text-slate-300">Code feed</span><span className="text-emerald-300">LOCAL PREVIEW</span></div><div className="space-y-2 font-mono text-[9px] text-slate-500"><p><span className="text-violet-300">const</span> result = solve(input);</p><p><span className="text-emerald-300">if</span> (result.valid) {'{'}</p><p className="pl-3">submit(result);</p><p>{'}'}</p></div></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-3 pt-3 text-[9px] text-slate-500"><span>Illustrative interface · Not live match data</span><span className="font-mono text-emerald-200/70">SYNC / READY</span></div>
      </div>
      <div className="absolute -bottom-5 -left-5 z-20 hidden rounded-xl border border-emerald-300/20 bg-[#102b2c] px-4 py-3 shadow-xl sm:block"><p className="font-mono text-[9px] text-emerald-300">ARENA ENGINE</p><p className="mt-1 text-xs font-semibold text-white">Skill-first competition</p></div>
    </div>
  );
}

function FeatureCard({ item, index }) {
  const Icon = item.icon;
  const violet = item.tone === 'violet';
  return (
    <article className={`group relative min-h-[190px] overflow-hidden rounded-[18px] border bg-[#0c1c22]/90 p-5 transition duration-300 hover:-translate-y-1 ${violet ? 'border-violet-400/45 shadow-[inset_0_0_40px_rgba(124,58,237,.10)] hover:border-violet-300/70' : 'border-emerald-300/20 hover:border-emerald-300/55'}`}>
      <div className={`pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full blur-3xl ${violet ? 'bg-violet-500/20' : 'bg-emerald-400/10'}`} />
      <div className="relative z-10 flex items-start justify-between"><span className={`grid h-10 w-10 place-items-center rounded-xl border ${violet ? 'border-violet-300/30 bg-violet-400/10 text-violet-200' : 'border-emerald-300/25 bg-emerald-300/[.08] text-emerald-200'}`}><Icon size={19}/></span><span className="font-mono text-[9px] text-slate-600">0{index+1} / MODULE</span></div>
      <h3 className="relative z-10 mt-5 text-base font-semibold text-slate-100">{item.title}</h3>
      <p className="relative z-10 mt-2 max-w-sm text-xs leading-5 text-slate-400">{item.copy}</p>
      <div className={`absolute bottom-0 left-5 right-5 h-px ${violet ? 'bg-gradient-to-r from-transparent via-violet-300/60 to-transparent' : 'bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent'}`} />
    </article>
  );
}

function LiveShowcase() {
  const [language, setLanguage] = useState('C++');
  const code = {
    'C++': ['#include <bits/stdc++.h>', 'using namespace std;', 'int main() {', '  vector<int> values = {2, 7, 11};', '  // build a solution, test edge cases', '  return 0;', '}'],
    Python: ['def solve(values):', '    seen = {}', '    for index, value in enumerate(values):', '        # reason about the invariant', '        seen[value] = index', '    return seen'],
    JavaScript: ['function solve(values) {', '  const seen = new Map();', '  for (const [index, value] of values.entries()) {', '    // validate the edge cases', '    seen.set(value, index);', '  }', '}'],
  };
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[.9fr_1.08fr_.9fr]">
      <div className="arena-panel p-4">
        <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold text-slate-100">Matchmaking console</h3><span className="text-[9px] font-mono text-emerald-300">PREVIEW</span></div>
        <div className="mb-4 rounded-xl border border-emerald-300/15 bg-[#071519] p-3"><div className="flex items-center justify-between text-[10px] text-slate-400"><span>Queue status</span><span className="text-emerald-300">READY TO JOIN</span></div><div className="mt-3 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/10 text-emerald-200"><Users size={17}/></span><div><p className="text-xs font-semibold text-slate-200">Find your next rival</p><p className="text-[10px] text-slate-500">Skill-based matchmaking</p></div></div></div>
        {['Choose a problem','Select a language','Enter matchmaking'].map((s,i)=><div key={s} className="flex items-center gap-3 border-b border-white/[.06] py-3 last:border-0"><span className="font-mono text-[10px] text-emerald-300">0{i+1}</span><span className="text-xs text-slate-300">{s}</span><ChevronRight className="ml-auto text-slate-600" size={14}/></div>)}
      </div>
      <div className="arena-panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div><p className="font-mono text-[9px] tracking-[.16em] text-emerald-300">DAILY PRACTICE</p><h3 className="mt-1 text-sm font-semibold text-white">Maximum Subarray</h3></div><span className="rounded bg-amber-300/10 px-2 py-1 text-[9px] text-amber-200">MEDIUM</span></div>
        <div className="flex gap-1 border-b border-white/[.06] px-4 py-2">{Object.keys(code).map(lang=><button key={lang} onClick={()=>setLanguage(lang)} className={`rounded-md px-2.5 py-1 text-[10px] transition ${language===lang?'bg-emerald-300/15 text-emerald-200':'text-slate-500 hover:text-slate-200'}`}>{lang}</button>)}</div>
        <div className="min-h-[190px] space-y-2 overflow-hidden bg-[#071419] p-4 font-mono text-[10px] leading-5 sm:text-[11px]">{code[language].map((line,i)=><div key={line} className="flex gap-4"><span className="select-none text-slate-700">{String(i+1).padStart(2,'0')}</span><span className={line.includes('//')||line.includes('#')?'text-slate-500':'text-emerald-100/85'}>{line}</span></div>)}</div>
        <div className="flex items-center justify-between border-t border-white/[.06] px-4 py-3 text-[9px] text-slate-500"><span>Code editor preview</span><span className="text-emerald-300">Practice mode</span></div>
      </div>
      <div className="arena-panel p-4">
        <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold text-slate-100">Activity stream</h3><Activity size={15} className="text-emerald-300"/></div>
        <div className="space-y-4">{['Choose a challenge and enter the queue.','Review your submission and test cases.','Track your progress from your profile.','Ask the coach for a reasoning hint.'].map((item,i)=><div key={item} className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,.7)]"/><div><p className="text-xs leading-5 text-slate-300">{item}</p><p className="mt-1 font-mono text-[9px] text-slate-600">WORKFLOW / 0{i+1}</p></div></div>)}</div>
        <div className="mt-5 rounded-lg border border-emerald-300/15 bg-emerald-300/[.05] p-3 text-[10px] text-emerald-200/80">A product preview of the arena workflow—not a live activity feed.</div>
      </div>
    </div>
  );
}

function JourneyDiagram() {
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-emerald-300/20 bg-[#09191e] p-5 sm:p-8">
      <div className="absolute inset-0 opacity-30" style={{backgroundImage:'linear-gradient(rgba(52,211,153,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(52,211,153,.12) 1px,transparent 1px)',backgroundSize:'28px 28px'}}/>
      <div className="relative grid gap-4 md:grid-cols-3">
        {steps.map((step,i)=><div key={step.n} className="relative rounded-xl border border-emerald-300/20 bg-[#10262b]/90 p-5 shadow-[0_15px_35px_rgba(0,0,0,.2)]"><div className="flex items-center justify-between"><span className="font-mono text-3xl font-semibold text-emerald-300">{step.n}</span><span className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-300/20 bg-emerald-300/10 text-emerald-200">{i===0?<Users size={17}/>:i===1?<Radio size={17}/>:<Swords size={17}/>}</span></div><h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3><p className="mt-2 text-xs leading-5 text-slate-400">{step.copy}</p>{i!==2&&<div className="mt-5 hidden items-center gap-2 font-mono text-[9px] text-emerald-300/70 md:flex">NEXT STAGE <ArrowRight size={13}/></div>}</div>)}
      </div>
      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[.07] bg-black/20 px-4 py-3"><span className="font-mono text-[9px] tracking-[.16em] text-slate-500">YOUR LOOP / PRACTICE → COMPETE → IMPROVE</span><span className="flex items-center gap-2 text-[10px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/>Built around your progress</span></div>
    </div>
  );
}

function CommunityPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
      <div className="arena-panel relative overflow-hidden p-5 sm:p-7"><div className="absolute -right-12 -top-20 h-52 w-52 rounded-full bg-emerald-400/10 blur-3xl"/><div className="relative flex flex-col gap-5 sm:flex-row sm:items-center"><div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-emerald-300/25 bg-emerald-300/10 text-emerald-200"><Code2 size={34}/></div><div><p className="font-mono text-[9px] tracking-[.18em] text-emerald-300">BUILT FOR DEVELOPERS</p><h3 className="mt-2 text-xl font-semibold text-white">A better way to practice together.</h3><p className="mt-2 max-w-xl text-xs leading-5 text-slate-400">Bring your curiosity, your favorite language, and a willingness to learn. The arena gives your practice a shared competitive edge.</p></div></div><div className="relative mt-6 flex flex-wrap gap-2">{['Competitive practice','Collaborative learning','Reasoning-first coaching','Skill progression'].map(t=><span key={t} className="rounded-full border border-emerald-300/15 bg-emerald-300/[.05] px-3 py-1.5 text-[10px] text-emerald-100/80">{t}</span>)}</div></div>
      <div className="arena-panel flex flex-col justify-between p-5"><div><Sparkles className="text-violet-300" size={22}/><h3 className="mt-4 text-lg font-semibold text-white">Your next level starts here.</h3><p className="mt-2 text-xs leading-5 text-slate-400">Make every session count with deliberate practice and useful feedback.</p></div><Link to="/ai-coach" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200 hover:text-emerald-100">Explore AI Coach <ArrowUpRight size={14}/></Link></div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="cc-landing relative isolate overflow-hidden bg-[#061319] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10"><div className="absolute -left-48 top-20 h-[32rem] w-[32rem] rounded-full bg-emerald-500/[.08] blur-[130px]"/><div className="absolute -right-48 top-[38rem] h-[34rem] w-[34rem] rounded-full bg-teal-500/[.06] blur-[140px]"/><div className="cc-landing-grid absolute inset-0 opacity-40"/></div>
      <section className="relative px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.92fr_1.08fr]">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/[.06] px-3 py-1.5 font-mono text-[9px] tracking-[.18em] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#34d399]"/> THE COMPETITIVE CODING ARENA</div>
            <h1 className="max-w-2xl text-[clamp(2.65rem,6vw,5.5rem)] font-semibold leading-[1.04] tracking-[-.055em] text-white">Think faster.<br/>Code sharper.<br/><span className="cc-landing-gradient">Compete beyond.</span></h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">The real-time multiplayer coding arena where developers clash, iterate with Socratic AI, and prove their skills through deliberate practice.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/register" className="cc-landing-button inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold text-[#04221a]">Enter Arena <ArrowUpRight size={15}/></Link><Link to="/problems" className="inline-flex items-center gap-2 rounded-lg border border-slate-500/30 bg-white/[.025] px-5 py-3 text-xs font-semibold text-slate-200 transition hover:border-emerald-300/40 hover:bg-emerald-300/[.05]">Explore Problems <ChevronRight size={15}/></Link></div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] text-slate-500"><span className="flex items-center gap-2"><ShieldCheck size={12} className="text-emerald-300"/> FAIR-PLAY FOCUSED</span><span className="flex items-center gap-2"><Zap size={12} className="text-emerald-300"/> BUILT FOR LIVE CODING</span></div>
          </div>
          <HeroConsole/>
        </div>
      </section>

      <section id="features" className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Feature 01" tag="THE TOOLKIT" title="Everything to level up" copy="A connected set of tools for focused practice, live competition, and thoughtful improvement."/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map((item,i)=><FeatureCard key={item.title} item={item} index={i}/>)}</div></div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Feature 02" tag="PRODUCT PREVIEW" title="What's happening right now" copy="Explore the core arena workflow through an interactive product preview. Live scores and community activity appear only when connected to real platform data."/><LiveShowcase/></div></section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Section 03" tag="GET STARTED" title="Up and running in 60 seconds" copy="A simple path from profile creation to your first competitive coding session."/><JourneyDiagram/></div></section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Section 04" tag="THE COMMUNITY" title="Made for developers who keep building" copy="A focused space to challenge yourself, learn from others, and turn practice into progress."/><CommunityPanel/></div></section>

      <section className="px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24"><div className="mx-auto max-w-7xl"><div className="relative overflow-hidden rounded-[22px] border border-emerald-300/30 bg-gradient-to-r from-[#122c30] via-[#10262c] to-[#102e2a] p-6 shadow-[0_25px_70px_rgba(0,0,0,.28)] sm:p-9"><div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl"/><div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="font-mono text-[9px] tracking-[.2em] text-emerald-300">THE NEXT MATCH IS YOURS</p><h2 className="mt-2 max-w-xl text-2xl font-semibold text-white sm:text-3xl">Ready to enter the arena?</h2><p className="mt-2 text-xs text-slate-400">Create your profile and start with a practice session.</p></div><Link to="/register" className="cc-landing-button inline-flex shrink-0 items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold text-[#04221a]">Enter Arena <ArrowUpRight size={15}/></Link></div></div></div></section>
    </main>
  );
}
