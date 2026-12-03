import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { ArrowLeft, ArrowRight, Check, Code2, Eye, EyeOff, LockKeyhole, Mail, UserRound, X } from "lucide-react";
import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register: registerUser, isLoading, error, clearAuthError } = useAuth();
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: { username: "", email: "", password: "", confirmPassword: "", acceptTerms: false },
  });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  const checks = [
    { label: "At least 8 characters", valid: password.length >= 8 },
    { label: "One uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "One lowercase letter", valid: /[a-z]/.test(password) },
    { label: "One number", valid: /[0-9]/.test(password) },
    { label: "One special character", valid: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter((item) => item.valid).length;
  const onSubmit = async ({ username, email, password: submittedPassword }) => {
    clearAuthError();
    await registerUser({ username: username.trim(), email: email.trim(), password: submittedPassword });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-violet-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-48 right-0 h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#0e1422]/95 shadow-[0_35px_100px_rgba(0,0,0,.48)] lg:grid-cols-[.92fr_1.08fr]">
        <section className="flex items-center justify-center px-6 py-10 sm:px-12 sm:py-12">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-white"><ArrowLeft size={14} /> Back to home</Link>
            <div className="mb-7">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><Code2 size={24} /></span>
              <p className="eyebrow">Join the arena</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">Create your account.</h1>
              <p className="mt-2 text-sm leading-6 text-slate-400">Set up your profile and start sharpening your edge.</p>
            </div>

            {error && <div role="alert" className="mb-5 rounded-xl border border-rose-400/20 bg-rose-400/[0.08] px-4 py-3 text-sm text-rose-200">{error}</div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div><label className="mb-2 block text-xs font-semibold text-slate-300">Username</label><div className="relative"><UserRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input autoComplete="username" placeholder="Choose a username" error={errors.username?.message} className="!rounded-xl !border-white/10 !bg-[#080d18] !py-3 !pl-10 !text-sm focus:!border-violet-400/60" {...register("username", { required: "Username is required", minLength: { value: 3, message: "Use at least 3 characters" }, maxLength: { value: 24, message: "Use 24 characters or fewer" }, pattern: { value: /^[a-zA-Z0-9_.-]+$/, message: "Use letters, numbers, dots, dashes or underscores" } })} /></div></div>
              <div><label className="mb-2 block text-xs font-semibold text-slate-300">Email address</label><div className="relative"><Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} className="!rounded-xl !border-white/10 !bg-[#080d18] !py-3 !pl-10 !text-sm focus:!border-violet-400/60" {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" } })} /></div></div>
              <div><label className="mb-2 block text-xs font-semibold text-slate-300">Password</label><div className="relative"><LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Create a strong password" error={errors.password?.message} className="!rounded-xl !border-white/10 !bg-[#080d18] !py-3 !pl-10 !pr-11 !text-sm focus:!border-violet-400/60" {...register("password", { required: "Password is required", minLength: { value: 8, message: "Use at least 8 characters" } })} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
                {password && <div className="mt-3"><div className="mb-2 flex gap-1">{checks.map((item) => <span key={item.label} className={`h-1 flex-1 rounded-full ${item.valid ? "bg-emerald-400" : "bg-white/10"}`} />)}</div><div className="grid grid-cols-2 gap-x-3 gap-y-1">{checks.map((item) => <span key={item.label} className={`flex items-center gap-1.5 text-[10px] ${item.valid ? "text-emerald-300" : "text-slate-600"}`}>{item.valid ? <Check size={11} /> : <X size={11} />}{item.label}</span>)}</div><p className="mt-2 text-[10px] text-slate-500">Password strength: {score === 5 ? "Strong" : score >= 3 ? "Getting there" : "Needs improvement"}</p></div>}
              </div>
              <div><label className="mb-2 block text-xs font-semibold text-slate-300">Confirm password</label><div className="relative"><LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter your password again" error={errors.confirmPassword?.message} className="!rounded-xl !border-white/10 !bg-[#080d18] !py-3 !pl-10 !pr-11 !text-sm focus:!border-violet-400/60" {...register("confirmPassword", { required: "Please confirm your password", validate: (value) => value === password || "Passwords do not match" })} /><button type="button" aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"} onClick={() => setShowConfirmPassword((value) => !value)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></div>
              <div><label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-500"><input type="checkbox" className="mt-0.5 rounded border-white/20 bg-[#080d18] text-violet-500 focus:ring-violet-400" {...register("acceptTerms", { required: "You must accept the terms to continue" })} /><span>I agree to the <Link to="/terms-of-service" className="text-violet-300 hover:text-violet-200">Terms of Service</Link> and <Link to="/privacy-policy" className="text-violet-300 hover:text-violet-200">Privacy Policy</Link>.</span></label>{errors.acceptTerms && <p className="mt-1 text-xs text-rose-300">{errors.acceptTerms.message}</p>}</div>
              <Button type="submit" loading={isLoading} size="lg" className="!flex !w-full !items-center !justify-center !gap-2 !rounded-xl !bg-gradient-to-r !from-violet-500 !to-indigo-500 !py-3.5 !font-bold !shadow-lg !shadow-violet-950/40 hover:!from-violet-400 hover:!to-indigo-400">Create account <ArrowRight size={16} /></Button>
            </form>

            <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-white/[0.08]" /><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-600">Or sign up with</span><span className="h-px flex-1 bg-white/[0.08]" /></div>
            <OAuthButtons />
            <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-semibold text-violet-300 hover:text-violet-200">Sign in</Link></p>
          </div>
        </section>

        <aside className="relative hidden flex-col justify-between overflow-hidden border-l border-white/[0.07] bg-gradient-to-br from-[#1b1a39] via-[#121b30] to-[#0d202c] p-12 lg:flex">
          <div className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full border border-violet-200/10" />
          <div className="relative"><p className="eyebrow">Start with a clear goal</p><h2 className="mt-7 max-w-sm text-4xl font-bold leading-[1.15] tracking-tight text-white">Turn practice into <span className="gradient-text">progress.</span></h2><p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">Build consistency, learn from difficult problems, and challenge yourself in a focused coding environment.</p></div>
          <div className="relative grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/10 bg-black/20 p-4"><p className="text-xs text-slate-500">01 / Learn</p><p className="mt-2 text-sm font-semibold text-white">Build fundamentals</p></div><div className="rounded-2xl border border-white/10 bg-black/20 p-4"><p className="text-xs text-slate-500">02 / Compete</p><p className="mt-2 text-sm font-semibold text-white">Test your skills</p></div></div>
          <p className="relative text-[10px] uppercase tracking-[.18em] text-slate-600">CodeCollab Arena · Competitive coding</p>
        </aside>
      </div>
    </main>
  );
}
