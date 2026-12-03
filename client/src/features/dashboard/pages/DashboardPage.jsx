import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  ArrowRight, Braces, Code2, Crown, Flame, Gauge, Swords, Terminal, Trophy, UserRound,
} from "lucide-react";
import StatsOverview from "../components/StatsOverview";

const actions = [
  { to: "/arena", title: "Enter the arena", description: "Find a rival and compete in a live coding battle.", icon: Swords, tone: "violet", label: "Competitive" },
  { to: "/practice", title: "Practice mode", description: "Work through a problem at your own pace.", icon: Terminal, tone: "cyan", label: "Self-paced" },
  { to: "/problems", title: "Explore problems", description: "Browse challenges and sharpen your fundamentals.", icon: Braces, tone: "blue", label: "Problem set" },
  { to: "/leaderboard", title: "Global rankings", description: "See how your rating compares with other coders.", icon: Trophy, tone: "amber", label: "Leaderboard" },
];

const toneClasses = {
  violet: "border-violet-400/20 bg-violet-400/10 text-violet-200",
  cyan: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
  blue: "border-blue-400/20 bg-blue-400/10 text-blue-200",
  amber: "border-amber-400/20 bg-amber-400/10 text-amber-200",
};

export default function DashboardPage() {
  const { user } = useSelector((state) => state.auth);
  const displayName = user?.displayName || user?.username || user?.name || "Developer";
  const firstName = displayName.split(/[\s._-]/)[0];

  return (
    <div className="app-container py-9 sm:py-12">
      <section className="relative overflow-hidden rounded-[26px] border border-violet-300/15 bg-gradient-to-br from-[#1b1c38] via-[#12192b] to-[#0d1722] p-6 shadow-2xl shadow-black/20 sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-36 right-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Your command center</span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Welcome back, {firstName}.</h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Make today count. Pick a challenge, sharpen your problem-solving, and keep building your competitive edge.
            </p>
          </div>
          <Link to="/arena" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-violet-100">
            Start a battle <ArrowRight size={16} />
          </Link>
        </div>
        <div className="relative mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2"><Flame size={14} className="text-orange-300" /> Consistency beats intensity</span>
          <span className="inline-flex items-center gap-2"><Gauge size={14} className="text-cyan-300" /> Improve one skill at a time</span>
          <span className="inline-flex items-center gap-2"><Crown size={14} className="text-violet-300" /> Compete with intent</span>
        </div>
      </section>

      <section className="mt-9">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Performance snapshot</p>
            <h2 className="mt-2 text-xl font-bold text-white">Your progress</h2>
          </div>
          <span className="text-xs text-slate-500">Based on your account data</span>
        </div>
        <StatsOverview />
      </section>

      <section className="mt-10">
        <div className="mb-5">
          <p className="eyebrow">Choose your next move</p>
          <h2 className="mt-2 text-xl font-bold text-white">Jump back in</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {actions.map(({ to, title, description, icon: Icon, tone, label }) => (
            <Link key={to} to={to} className="surface-card surface-card-hover group p-5">
              <div className="flex items-start justify-between gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${toneClasses[tone]}`}><Icon size={20} /></span>
                <ArrowRight size={17} className="mt-1 text-slate-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-200" />
              </div>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">{label}</p>
              <h3 className="mt-1 text-base font-bold text-white">{title}</h3>
              <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-400">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-[1.35fr_.65fr]">
        <div className="surface-card p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-violet-200"><Code2 size={19} /></span>
            <div><h2 className="font-bold text-white">Build your momentum</h2><p className="mt-1 text-xs text-slate-500">A simple routine that compounds</p></div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Solve", "Complete one problem with full understanding."],
              ["02", "Compete", "Test your speed and accuracy in the arena."],
              ["03", "Review", "Understand mistakes before moving on."],
            ].map(([number, title, copy]) => (
              <div key={number} className="border-l border-violet-300/25 pl-4">
                <span className="text-xs font-bold tracking-widest text-violet-300">{number}</span>
                <h3 className="mt-2 text-sm font-semibold text-slate-100">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">{copy}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="surface-card flex flex-col justify-between p-6 sm:p-7">
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200"><UserRound size={19} /></span>
            <h2 className="mt-4 font-bold text-white">Your account</h2>
            <p className="mt-2 break-all text-sm text-slate-400">{user?.email || "Add an email to your account profile."}</p>
          </div>
          <div className="mt-6 border-t border-white/[0.07] pt-4">
            <p className="text-xs text-slate-500">Signed in as</p>
            <p className="mt-1 text-sm font-semibold text-slate-200">{displayName}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
