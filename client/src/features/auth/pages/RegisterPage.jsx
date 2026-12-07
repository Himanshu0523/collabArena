import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { ArrowRight, BrainCircuit, Check, Code2, Eye, EyeOff, Lock, Mail, ShieldCheck, Swords, Trophy, User, X, Sparkles } from "lucide-react";
import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

const highlights = [
  { icon: Swords, title: "1v1 Real-Time Battles", description: "Multiplayer matching and live coding" },
  { icon: BrainCircuit, title: "AI Socratic Coach", description: "Personalized hints and feedback" },
  { icon: Trophy, title: "ELO Leaderboard", description: "Climb the ranks and compete globally" },
];

const strengthChecks = [
  { key: "hasMinLength", label: "At least 8 characters" },
  { key: "hasUpperCase", label: "One uppercase letter" },
  { key: "hasLowerCase", label: "One lowercase letter" },
  { key: "hasNumber", label: "One number" },
  { key: "hasSpecialChar", label: "One special character" },
];

export default function RegisterPage() {
  const [localError, setLocalError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register: registerUser, isLoading, error: authError, clearAuthError } = useAuth();

  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm({ defaultValues: { username: "", email: "", password: "", confirmPassword: "", acceptTerms: false } });

  const password = useWatch({ control, name: "password", defaultValue: "" });
  const confirmPassword = useWatch({ control, name: "confirmPassword", defaultValue: "" });
  const passwordStrength = {
    hasMinLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*]/.test(password),
  };
  const strengthScore = Object.values(passwordStrength).filter(Boolean).length;
  const strengthColor = strengthScore <= 2 ? "bg-rose-400" : strengthScore <= 3 ? "bg-amber-400" : strengthScore <= 4 ? "bg-sky-400" : "bg-emerald-400";
  const strengthText = strengthScore <= 2 ? "Weak" : strengthScore <= 3 ? "Fair" : strengthScore <= 4 ? "Good" : "Strong";
  const displayError = localError || authError;

  const onSubmit = async (data) => {
    setLocalError("");
    clearAuthError();
    const result = await registerUser({ username: data.username, email: data.email, password: data.password });
    if (!result?.success) setLocalError(result?.error || "Registration failed");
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

          <div className="py-7 sm:py-9 lg:py-14">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 text-xs font-medium tracking-wide text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> YOUR NEXT MATCH STARTS HERE</div>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">Create your<br /><span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">competitive edge.</span></h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">Join developers who practice with purpose, compete in real time, and improve through deliberate feedback.</p>

            <div className="mt-9 max-w-lg space-y-5">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <div key={title} className="group flex items-center gap-4">
                  <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-emerald-300/25 bg-emerald-300/[0.08] text-emerald-300 transition-colors group-hover:bg-emerald-300/[0.14]"><Icon size={21} />{index !== highlights.length - 1 && <span className="absolute -bottom-6 left-1/2 h-5 w-px bg-gradient-to-b from-emerald-300/40 to-transparent" />}</div>
                  <div><h2 className="font-semibold text-slate-100">{title}</h2><p className="mt-0.5 text-sm text-slate-400">{description}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={14} className="text-emerald-400" /> One account · Battles, practice, and progress</div>
        </section>

        <section className="flex min-h-[calc(100svh-2rem)] min-w-0 flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:min-h-0 lg:p-10 xl:p-12">
          <Link to="/" className="mb-6 inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300">
              <Code2 size={20} strokeWidth={2.5} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">CodeCollab <span className="text-emerald-300">Arena</span></span>
          </Link>
          <div className="w-full min-w-0 max-w-md rounded-2xl border border-emerald-200/20 bg-slate-800/55 p-6 shadow-[0_0_55px_rgba(16,185,129,.08),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-2xl sm:p-8">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-emerald-300/30 bg-emerald-300/10 text-emerald-300"><Sparkles size={22} /></div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Create your account</h2>
              <p className="mt-1.5 text-sm text-slate-400">Enter your details to get started</p>
            </div>

            {displayError && <div role="alert" className="mb-5 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] p-3.5 text-sm text-rose-200"><p className="font-semibold">Registration failed</p><p className="mt-1 break-words text-rose-200/80">{displayError}</p></div>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="register-username" className="mb-2 block text-sm font-medium text-slate-200">Username</label>
                <div className="relative"><User size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input id="register-username" autoComplete="username" placeholder="e.g., your_username" className="pl-10" error={errors.username?.message} {...register("username", { required: "Username is required", minLength: { value: 3, message: "Minimum 3 characters" } })} /></div>
              </div>
              <div>
                <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-slate-200">Email address</label>
                <div className="relative"><Mail size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input id="register-email" type="email" autoComplete="email" placeholder="you@example.com" className="pl-10" error={errors.email?.message} {...register("email", { required: "Email is required" })} /></div>
              </div>
              <div>
                <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-slate-200">Password</label>
                <div className="relative"><Lock size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input id="register-password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Minimum 8 characters" className="pl-10 pr-12" error={errors.password?.message} {...register("password", { required: "Password is required", minLength: { value: 8, message: "Minimum 8 characters" } })} /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded text-slate-400 transition hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
                {password && <div className="mt-3 rounded-lg border border-white/[0.06] bg-slate-950/30 p-3"><div className="mb-2 flex gap-1">{[1, 2, 3, 4, 5].map((level) => <span key={level} className={`h-1 flex-1 rounded-full ${level <= strengthScore ? strengthColor : "bg-slate-700"}`} />)}</div><p className="mb-2 text-xs text-slate-400">Password strength: <span className="font-semibold text-slate-200">{strengthText}</span></p><div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">{strengthChecks.map(({ key, label }) => <span key={key} className={`flex items-center gap-1.5 text-[11px] ${passwordStrength[key] ? "text-emerald-300" : "text-slate-500"}`}>{passwordStrength[key] ? <Check size={12} /> : <X size={12} />}{label}</span>)}</div></div>}
              </div>
              <div>
                <label htmlFor="register-confirm-password" className="mb-2 block text-sm font-medium text-slate-200">Confirm password</label>
                <div className="relative"><Lock size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" /><Input id="register-confirm-password" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder="Repeat your password" className="pl-10 pr-12" error={errors.confirmPassword?.message} {...register("confirmPassword", { required: "Please confirm your password", validate: (value) => value === getValues("password") || "Passwords do not match" })} /><button type="button" aria-label={showConfirmPassword ? "Hide password" : "Show password"} onClick={() => setShowConfirmPassword((value) => !value)} className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded text-slate-400 transition hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">{showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>{confirmPassword && confirmPassword === password && <Check size={16} className="absolute right-10 top-1/2 -translate-y-1/2 text-emerald-400" />}</div>
              </div>
              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-400"><input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-600 bg-slate-900 accent-emerald-400 focus:ring-emerald-400/30" {...register("acceptTerms", { required: "You must accept the terms to continue" })} /><span>I agree to the <Link to="/terms" className="font-medium text-emerald-300 hover:text-emerald-200">Terms of Service</Link> and <Link to="/privacy" className="font-medium text-emerald-300 hover:text-emerald-200">Privacy Policy</Link>.</span></label>
                {errors.acceptTerms && <p className="mt-1 text-xs text-rose-300">{errors.acceptTerms.message}</p>}
              </div>
              <Button type="submit" loading={isLoading} className="w-full" size="lg">Create Account &amp; Enter Arena <ArrowRight size={17} className="ml-2" /></Button>
            </form>

            <div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-white/10" /><span className="text-xs text-slate-500">OR SIGN UP WITH</span><span className="h-px flex-1 bg-white/10" /></div>
            <OAuthButtons />
            <p className="mt-6 text-center text-sm text-slate-400">Already have an account? <Link to="/login" className="font-semibold text-emerald-300 transition hover:text-emerald-200">Log in</Link></p>
          </div>
        </section>
      </div>
    </main>
  );
}
