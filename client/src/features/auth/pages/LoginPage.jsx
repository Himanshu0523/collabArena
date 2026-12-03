import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ArrowLeft, ArrowRight, Code2, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-violet-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-48 right-0 h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#0e1422]/95 shadow-[0_35px_100px_rgba(0,0,0,.48)] lg:grid-cols-[.92fr_1.08fr]">
        <section className="flex items-center justify-center px-6 py-10 sm:px-12 sm:py-14">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-white"><ArrowLeft size={14} /> Back to home</Link>
            <div className="mb-8">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><Code2 size={24} /></span>
              <p className="eyebrow">Welcome back</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">Sign in to your arena.</h1>
              <p className="mt-2 text-sm leading-6 text-slate-400">Pick up where you left off and get back to improving.</p>
            </div>

            {error && <div role="alert" className="mb-5 rounded-xl border border-rose-400/20 bg-rose-400/[0.08] px-4 py-3 text-sm text-rose-200">{error}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-300">Email address</label>
                <div className="relative"><Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} className="!rounded-xl !border-white/10 !bg-[#080d18] !py-3 !pl-10 !text-sm focus:!border-violet-400/60" {...register("email", { required: "Email is required" })} /></div>
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-300">Password</label>
                <div className="relative"><LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" error={errors.password?.message} className="!rounded-xl !border-white/10 !bg-[#080d18] !py-3 !pl-10 !pr-11 !text-sm focus:!border-violet-400/60" {...register("password", { required: "Password is required" })} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
              </div>
              <div className="flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-400"><input type="checkbox" className="rounded border-white/20 bg-[#080d18] text-violet-500 focus:ring-violet-400" {...register("rememberMe")} /> Remember me</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-violet-300 hover:text-violet-200">Forgot password?</Link>
              </div>
              <Button type="submit" loading={isLoading} size="lg" className="!flex !w-full !items-center !justify-center !gap-2 !rounded-xl !bg-gradient-to-r !from-violet-500 !to-indigo-500 !py-3.5 !font-bold !shadow-lg !shadow-violet-950/40 hover:!from-violet-400 hover:!to-indigo-400">Sign in <ArrowRight size={16} /></Button>
            </form>

            <div className="my-7 flex items-center gap-3"><span className="h-px flex-1 bg-white/[0.08]" /><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-600">Or continue with</span><span className="h-px flex-1 bg-white/[0.08]" /></div>
            <OAuthButtons />
            <p className="mt-7 text-center text-sm text-slate-500">New to CodeCollab Arena? <Link to="/register" className="font-semibold text-violet-300 hover:text-violet-200">Create an account</Link></p>
          </div>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden border-l border-white/[0.07] bg-gradient-to-br from-[#1b1a39] via-[#121b30] to-[#0d202c] p-12 lg:flex">
          <div className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full border border-violet-200/10" />
          <div className="pointer-events-none absolute -right-10 top-28 h-52 w-52 rounded-full border border-cyan-200/10" />
          <div className="relative">
            <span className="eyebrow"><Sparkles size={13} /> Built for deliberate practice</span>
            <h2 className="mt-7 max-w-sm text-4xl font-bold leading-[1.15] tracking-tight text-white">Your next breakthrough starts with <span className="gradient-text">one more problem.</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">Train your problem-solving, test your speed, and compete with developers who keep you moving forward.</p>
          </div>
          <div className="relative rounded-2xl border border-white/10 bg-black/20 p-5 backdrop-blur">
            <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-200"><ShieldCheck size={19} /></span><div><p className="text-sm font-semibold text-white">Your workspace, your pace</p><p className="mt-1 text-xs text-slate-400">Sign in securely to continue.</p></div></div>
          </div>
          <p className="relative text-[10px] uppercase tracking-[.18em] text-slate-600">CodeCollab Arena · Competitive coding</p>
        </aside>
      </div>
    </main>
  );
}
