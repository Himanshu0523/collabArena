import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ArrowRight, Code2, Eye, EyeOff, Lock, Mail, ShieldCheck, Swords, BrainCircuit, Trophy, Sparkles } from "lucide-react";
import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

const highlights = [
  { icon: Swords, title: "1v1 Real-Time Battles", description: "Match with developers and code live" },
  { icon: BrainCircuit, title: "AI Socratic Coach", description: "Get guided hints, not copied answers" },
  { icon: Trophy, title: "ELO Leaderboard", description: "Track progress and climb the ranks" },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error, clearAuthError, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  useEffect(() => {
    if (isAuthenticated && user) navigate("/dashboard", { replace: true });
  }, [isAuthenticated, user, navigate]);

  const onSubmit = async (data) => {
    clearAuthError();
    await login(data);
  };

  return (
    <main className="relative isolate min-h-[100svh] overflow-x-hidden overflow-y-auto bg-[#07131b] px-3 py-4 text-slate-100 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute -right-24 -top-28 h-[30rem] w-[30rem] rounded-full bg-teal-400/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(45,212,191,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,.16) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "linear-gradient(to bottom, black, transparent 85%)" }} />
        <svg className="absolute right-8 top-10 h-72 w-72 text-emerald-300/10" viewBox="0 0 300 300" fill="none"><path d="M150 8 286 86v128l-136 78L14 214V86L150 8Z M150 8v284 M14 86l272 128 M286 86 14 214" stroke="currentColor" strokeWidth="1" /></svg>
        <div className="absolute bottom-0 left-1/3 h-px w-1/2 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-2rem)] w-full max-w-6xl overflow-hidden rounded-2xl sm:rounded-[28px] border border-white/10 bg-slate-900/35 shadow-[0_30px_100px_rgba(0,0,0,.38)] backdrop-blur-xl grid-cols-1 lg:grid-cols-[1.08fr_.92fr]">
        <section className="relative hidden flex-col justify-between border-b border-white/10 p-5 sm:p-8 md:p-10 lg:flex lg:border-b-0 lg:border-r lg:p-12">
          <Link to="/" className="inline-flex w-fit items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,.2)]"><Code2 size={25} strokeWidth={2.5} /></span>
            <span className="text-xl font-bold tracking-tight">CodeCollab <span className="text-emerald-300">Arena</span></span>
          </Link>

          <div className="py-8 sm:py-10 lg:py-16">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 text-xs font-medium tracking-wide text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> THE COMPETITIVE CODING ARENA</div>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">Think faster.<br /><span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">Battle smarter.</span></h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">Sign in to challenge developers, sharpen your problem-solving, and build momentum one match at a time.</p>

            <div className="mt-10 max-w-lg space-y-5">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <div key={title} className="group flex items-center gap-4">
                  <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-emerald-300/25 bg-emerald-300/[0.08] text-emerald-300 transition-colors group-hover:bg-emerald-300/[0.14]"><Icon size={21} />{index !== highlights.length - 1 && <span className="absolute -bottom-6 left-1/2 h-5 w-px bg-gradient-to-b from-emerald-300/40 to-transparent" />}</div>
                  <div><h2 className="font-semibold text-slate-100">{title}</h2><p className="mt-0.5 text-sm text-slate-400">{description}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={14} className="text-emerald-400" /> Secure sign-in · Your progress stays yours</div>
        </section>

        <section className="flex min-h-[calc(100svh-2rem)] min-w-0 flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:min-h-0 lg:p-10 xl:p-12">
          <Link to="/" className="mb-6 inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300">
              <Code2 size={20} strokeWidth={2.5} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">CodeCollab <span className="text-emerald-300">Arena</span></span>
          </Link>
          <div className="w-full min-w-0 max-w-md rounded-2xl border border-emerald-200/20 bg-slate-800/55 p-6 shadow-[0_0_55px_rgba(16,185,129,.08),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-2xl sm:p-8">
            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-emerald-300/30 bg-emerald-300/10 text-emerald-300"><Sparkles size={22} /></div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Welcome back</h2>
              <p className="mt-1.5 text-sm text-slate-400">Enter your details to get back in the game</p>
            </div>

            {error && <div role="alert" className="mb-5 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] p-3.5 text-sm text-rose-200"><p className="font-semibold">Sign-in failed</p><p className="mt-1 break-words text-rose-200/80">{error}</p></div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-slate-200">Email address</label>
                <div className="relative"><Mail size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} className="pl-10" {...register("email", { required: "Email is required" })} /></div>
              </div>
              <div>
                <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-slate-200">Password</label>
                <div className="relative"><Lock size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" error={errors.password?.message} className="pl-10 pr-12" {...register("password", { required: "Password is required" })} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded text-slate-400 transition hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-slate-400"><input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-400 accent-emerald-400 focus:ring-emerald-400/30" {...register("rememberMe")} />Remember me</label>
                <Link to="/forgot-password" className="font-medium text-emerald-300 transition hover:text-emerald-200">Forgot password?</Link>
              </div>
              <Button type="submit" loading={isLoading} size="lg" className="w-full">Sign In <ArrowRight size={17} className="ml-2" /></Button>
            </form>

            <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-white/10" /><span className="text-xs text-slate-500">OR CONTINUE WITH</span><span className="h-px flex-1 bg-white/10" /></div>
            <OAuthButtons />
            <p className="mt-7 text-center text-sm text-slate-400">New to the arena? <Link to="/register" className="font-semibold text-emerald-300 transition hover:text-emerald-200">Create an account</Link></p>
          </div>
        </section>
      </div>
    </main>
  );
}
