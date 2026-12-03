import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ArrowRight, BarChart3, Braces, Check, Code2, Globe2, Play, ShieldCheck, Swords, Trophy, Users, Zap,
} from "lucide-react";

const features = [
  { icon: Swords, title: "Real-time coding battles", copy: "Challenge another developer and solve the same problem under pressure.", tag: "Compete", tone: "violet" },
  { icon: Braces, title: "A focused problem library", copy: "Explore coding challenges and build stronger data-structure and algorithm fundamentals.", tag: "Practice", tone: "cyan" },
  { icon: Code2, title: "A dedicated coding arena", copy: "Work in an integrated coding environment designed around the challenge.", tag: "Create", tone: "blue" },
  { icon: Trophy, title: "Competitive rankings", copy: "Track your standing and use competition as a signal for where to improve.", tag: "Progress", tone: "amber" },
];

const steps = [
  ["01", "Create your profile", "Set up your account and enter your coding workspace."],
  ["02", "Choose a challenge", "Practice independently or test yourself in a live battle."],
  ["03", "Learn from the result", "Review the outcome, identify gaps, and take on the next problem."],
];

const tones = {
  violet: "bg-violet-400/10 text-violet-200 border-violet-300/15",
  cyan: "bg-cyan-400/10 text-cyan-200 border-cyan-300/15",
  blue: "bg-blue-400/10 text-blue-200 border-blue-300/15",
  amber: "bg-amber-400/10 text-amber-200 border-amber-300/15",
};

export default function HomePage() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <main className="overflow-hidden">
      <section className="relative pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[34rem] w-[56rem] -translate-x-1/2 rounded-full bg-violet-600/[0.11] blur-[120px]" />
          <div className="absolute -right-32 top-40 h-80 w-80 rounded-full bg-cyan-500/[0.08] blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.13]" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.18) 1px, transparent 1px)", backgroundSize: "56px 56px", maskImage: "linear-gradient(to bottom, black, transparent 78%)" }} />
        </div>
        <div className="app-container relative">
          <div className="mx-auto max-w-4xl text-center">
            <span className="eyebrow rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-4 py-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" /> A competitive space for developers</span>
            <h1 className="mt-8 text-5xl font-bold leading-[1.04] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
              Think clearly.<br /><span className="gradient-text">Code fearlessly.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              CodeCollab Arena brings coding practice and real-time competition into one focused workspace. Build skill through repetition, feedback, and challenge.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to={isAuthenticated ? "/dashboard" : "/register"} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-violet-950/30 transition-all hover:-translate-y-0.5 hover:bg-violet-100 sm:w-auto">
                {isAuthenticated ? "Open dashboard" : "Create your account"} <ArrowRight size={16} />
              </Link>
              <Link to={isAuthenticated ? "/problems" : "/login"} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-300/25 hover:bg-white/[0.07] sm:w-auto">
                <Play size={15} /> {isAuthenticated ? "Browse problems" : "Sign in"}
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="surface-card relative overflow-hidden border-white/10 p-3 shadow-[0_40px_100px_rgba(0,0,0,.4)] sm:p-5">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-3 pb-4">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" /><span className="ml-3 text-xs font-medium text-slate-500">arena / challenge.cpp</span></div>
                <span className="rounded-lg border border-emerald-300/15 bg-emerald-300/[0.07] px-2.5 py-1 text-[10px] font-semibold text-emerald-200">Workspace preview</span>
              </div>
              <div className="grid min-h-[250px] gap-3 p-2 sm:grid-cols-[.72fr_1.28fr] sm:p-4">
                <div className="rounded-xl border border-white/[0.06] bg-[#090e19] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-300">Challenge</p>
                  <h3 className="mt-4 text-lg font-bold text-white">Two Sum</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">Given an array of integers and a target, return the indices of two numbers that add up to the target.</p>
                  <div className="mt-5 space-y-2"><div className="h-2 w-full rounded-full bg-white/[0.05]" /><div className="h-2 w-4/5 rounded-full bg-white/[0.05]" /><div className="h-2 w-2/3 rounded-full bg-white/[0.05]" /></div>
                  <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-500"><ShieldCheck size={13} className="text-emerald-300" /> Focus mode enabled</div>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-[#090e19] p-4 font-mono text-xs leading-7 sm:p-5 sm:text-sm">
                  <div className="mb-4 flex items-center justify-between"><span className="text-slate-500">solution.cpp</span><span className="text-[10px] text-slate-600">C++17</span></div>
                  <p><span className="text-violet-300">#include</span> <span className="text-emerald-300">&lt;bits/stdc++.h&gt;</span></p>
                  <p><span className="text-violet-300">using namespace</span> <span className="text-cyan-200">std</span>;</p>
                  <p className="mt-3"><span className="text-violet-300">vector</span>&lt;<span className="text-cyan-200">int</span>&gt; twoSum(vector&lt;<span className="text-cyan-200">int</span>&gt;&amp; nums, <span className="text-cyan-200">int</span> target) {"{"}</p>
                  <p className="pl-5 text-slate-400"><span className="text-violet-300">unordered_map</span>&lt;<span className="text-cyan-200">int</span>, <span className="text-cyan-200">int</span>&gt; seen;</p>
                  <p className="pl-5 text-slate-400"><span className="text-violet-300">for</span> (<span className="text-cyan-200">int</span> i = 0; i &lt; nums.size(); ++i) {"{"}</p>
                  <p className="pl-10 text-slate-400"><span className="text-violet-300">int</span> need = target - nums[i];</p>
                  <p className="pl-10 text-slate-400"><span className="text-violet-300">if</span> (seen.count(need)) <span className="text-emerald-300">return</span> {"{"}seen[need], i{"}"};</p>
                  <p className="pl-10 text-slate-400">seen[nums[i]] = i;</p>
                  <p className="pl-5 text-slate-400">{"}"}</p>
                  <p className="text-slate-400">{"}"}</p>
                  <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-[10px] text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ready for your next challenge</div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[11px] font-medium text-slate-600"><span className="inline-flex items-center gap-2"><Users size={13} /> Developer community</span><span className="inline-flex items-center gap-2"><Zap size={13} /> Practice with purpose</span><span className="inline-flex items-center gap-2"><Globe2 size={13} /> Compete from anywhere</span></div>
          </div>
        </div>
      </section>

      <section id="features" className="app-container scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">One workspace, multiple ways to grow</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Everything starts with <span className="gradient-text">better practice.</span></h2><p className="mt-4 text-sm leading-7 text-slate-400">A focused set of tools to help you learn, compete, and measure progress.</p></div>
        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, copy, tag, tone }) => <article key={title} className="surface-card surface-card-hover p-5"><span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${tones[tone]}`}><Icon size={20} /></span><p className="mt-5 text-[10px] font-bold uppercase tracking-[.16em] text-slate-600">{tag}</p><h3 className="mt-2 text-base font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p></article>)}
        </div>
      </section>

      <section id="how-it-works" className="border-y border-white/[0.06] bg-white/[0.015] py-16 sm:py-20">
        <div className="app-container">
          <div className="max-w-xl"><p className="eyebrow">A simple loop</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Turn effort into <span className="gradient-text">measurable progress.</span></h2></div>
          <div className="mt-10 grid gap-7 md:grid-cols-3">{steps.map(([number, title, copy], index) => <div key={number} className="relative border-t border-violet-300/20 pt-5"><span className="text-xs font-bold tracking-[.18em] text-violet-300">{number}</span><h3 className="mt-3 text-lg font-bold text-white">{title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{copy}</p>{index < 2 && <ArrowRight size={18} className="absolute right-0 top-5 hidden text-slate-700 md:block" />}</div>)}</div>
        </div>
      </section>

      <section className="app-container py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-[28px] border border-violet-300/15 bg-gradient-to-r from-[#211c43] via-[#171b35] to-[#102331] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[90px]" />
          <div className="relative"><span className="eyebrow"><Check size={13} /> Your next session is one click away</span><h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to put your skills to the test?</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">Create an account, choose a challenge, and start building the habits that make strong developers.</p><Link to={isAuthenticated ? "/dashboard" : "/register"} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-violet-100">{isAuthenticated ? "Go to dashboard" : "Get started"} <ArrowRight size={16} /></Link></div>
        </div>
      </section>
    </main>
  );
}
