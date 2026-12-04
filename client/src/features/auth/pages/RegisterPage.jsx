import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { ArrowUpRight, Check, Code2, Eye, EyeOff, Mail, ShieldCheck, Swords, Trophy, UserRound, X } from "lucide-react";

import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

const highlights = [
  {
    icon: Swords,
    title: "1v1 Real-Time Battles",
    description: "Match with developers and solve problems live.",
  },
  {
    icon: Code2,
    title: "Live Code Collaboration",
    description: "Write, run and submit code in a shared arena.",
  },
  {
    icon: Trophy,
    title: "Competitive Progress",
    description: "Build your rating through real match results.",
  },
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
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const password = useWatch({ control, name: "password", defaultValue: "" });
  const confirmPassword = useWatch({ control, name: "confirmPassword", defaultValue: "" });

  const passwordChecks = [
    { label: "8+ characters", valid: password.length >= 8 },
    { label: "Uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "Number", valid: /[0-9]/.test(password) },
    { label: "Special character", valid: /[!@#$%^&*]/.test(password) },
  ];
  const strength = passwordChecks.filter((item) => item.valid).length;
  const displayError = localError || authError;

  const onSubmit = async (data) => {
    setLocalError("");
    clearAuthError();
    const result = await registerUser({
      username: data.username.trim(),
      email: data.email.trim(),
      password: data.password,
    });
    if (!result?.success) setLocalError(result?.error || "Registration failed. Please try again.");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080f17] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 bottom-[-8rem] h-[28rem] w-[28rem] rounded-full bg-emerald-500/[0.13] blur-[120px]" />
        <div className="absolute -right-32 top-[-9rem] h-[32rem] w-[32rem] rounded-full bg-teal-400/[0.12] blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.12) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "linear-gradient(to bottom, black, transparent 90%)" }} />
        <div className="absolute right-[12%] top-[16%] h-56 w-56 rotate-45 border border-emerald-300/10" />
        <div className="absolute bottom-[12%] left-[7%] h-40 w-40 rotate-45 border border-cyan-300/10" />
        {[0, 1, 2, 3, 4, 5].map((dot) => (
          <span key={dot} className="absolute h-1 w-1 rounded-full bg-emerald-300/70 shadow-[0_0_12px_rgba(52,211,153,.8)]" style={{ left: `${8 + dot * 15}%`, top: `${18 + (dot % 3) * 23}%` }} />
        ))}
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/[0.12] bg-slate-900/55 shadow-[0_28px_100px_rgba(0,0,0,.42)] backdrop-blur-2xl lg:grid-cols-[minmax(0,1.2fr)_minmax(390px,.8fr)]">
        <section className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <Link to="/" className="inline-flex w-fit items-center gap-3 rounded-xl text-lg font-semibold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/30 bg-emerald-300/10 text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,.18)]">
              <Code2 size={25} />
            </span>
            <span className="whitespace-nowrap">CodeCollab <span className="text-emerald-300">Arena</span></span>
          </Link>

          <div className="my-12 max-w-xl lg:my-0 lg:py-16">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Your next level starts here
            </p>
            <h1 className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Create your account.
              <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">Enter the arena.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">
              Join a competitive coding community. Build, battle and improve your problem-solving skills in real time.
            </p>

            <div className="mt-10 space-y-5">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <div key={title} className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-300/[0.08] text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,.08)] transition group-hover:border-emerald-300/50 group-hover:bg-emerald-300/[0.13]">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">{title}</h2>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">{description}</p>
                  </div>
                  {index < highlights.length - 1 && <span className="sr-only">Next feature</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} className="text-emerald-300" />
            Secure account creation · Your credentials stay private
          </div>
        </section>

        <section className="flex items-center justify-center border-t border-white/[0.08] bg-slate-950/35 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
          <div className="w-full max-w-md rounded-2xl border border-white/[0.14] bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,.28)] backdrop-blur-xl sm:p-8">
            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-300/10 text-emerald-300">
                <UserRound size={21} />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Sign Up</h2>
              <p className="mt-2 text-sm text-slate-400">Enter your details to get started</p>
            </div>

            {displayError && (
              <div role="alert" className="mb-5 flex gap-2 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] p-3 text-sm text-rose-200">
                <X size={17} className="mt-0.5 shrink-0" />
                <span>{displayError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="register-username" className="mb-1.5 block text-xs font-medium text-slate-300">Username</label>
                <Input
                  id="register-username"
                  autoComplete="username"
                  placeholder="e.g., Himanshu"
                  className="!rounded-lg !border-white/15 !bg-slate-950/35 !px-3 !py-2.5 !text-sm focus:!border-emerald-300/50 focus:!ring-emerald-300/20"
                  error={errors.username?.message}
                  {...register("username", {
                    required: "Username is required",
                    minLength: { value: 3, message: "Use at least 3 characters" },
                    maxLength: { value: 24, message: "Use no more than 24 characters" },
                    pattern: { value: /^[a-zA-Z0-9_]+$/, message: "Use letters, numbers and underscores only" },
                  })}
                />
              </div>

              <div>
                <label htmlFor="register-email" className="mb-1.5 block text-xs font-medium text-slate-300">Email Address</label>
                <Input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g., you@example.com"
                  className="!rounded-lg !border-white/15 !bg-slate-950/35 !px-3 !py-2.5 !text-sm focus:!border-emerald-300/50 focus:!ring-emerald-300/20"
                  error={errors.email?.message}
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                  })}
                />
              </div>

              <div>
                <label htmlFor="register-password" className="mb-1.5 block text-xs font-medium text-slate-300">Password</label>
                <div className="relative">
                  <Input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a strong password"
                    className="!rounded-lg !border-white/15 !bg-slate-950/35 !py-2.5 !pl-3 !pr-16 !text-sm focus:!border-emerald-300/50 focus:!ring-emerald-300/20"
                    error={errors.password?.message}
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 8, message: "Use at least 8 characters" },
                    })}
                  />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 transition hover:text-emerald-200">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((step) => <span key={step} className={`h-1 flex-1 rounded-full ${step <= strength ? (strength <= 1 ? "bg-rose-400" : strength <= 2 ? "bg-amber-300" : strength === 3 ? "bg-cyan-300" : "bg-emerald-300") : "bg-slate-700"}`} />)}
                    </div>
                    <p className="mt-1.5 text-[10px] text-slate-500">Password checks: {passwordChecks.filter((item) => item.valid).length}/4 met</p>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="register-confirm-password" className="mb-1.5 block text-xs font-medium text-slate-300">Confirm Password</label>
                <div className="relative">
                  <Input
                    id="register-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter your password again"
                    className="!rounded-lg !border-white/15 !bg-slate-950/35 !py-2.5 !pl-3 !pr-16 !text-sm focus:!border-emerald-300/50 focus:!ring-emerald-300/20"
                    error={errors.confirmPassword?.message}
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: (value) => value === password || "Passwords do not match",
                    })}
                  />
                  <button type="button" onClick={() => setShowConfirmPassword((value) => !value)} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 transition hover:text-emerald-200">
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {confirmPassword && confirmPassword === password && <p className="mt-1.5 flex items-center gap-1 text-[11px] text-emerald-300"><Check size={12} /> Passwords match</p>}
              </div>

              <label className="flex items-start gap-2 pt-1 text-xs leading-5 text-slate-400">
                <input type="checkbox" className="mt-1 h-3.5 w-3.5 rounded border-white/20 bg-slate-900 accent-emerald-400" {...register("acceptTerms", { required: "You must accept the terms to create an account" })} />
                <span>I agree to the <Link to="/terms" className="text-emerald-300 hover:text-emerald-200">Terms of Service</Link> and <Link to="/privacy" className="text-emerald-300 hover:text-emerald-200">Privacy Policy</Link>.</span>
              </label>
              {errors.acceptTerms && <p className="-mt-2 text-xs text-rose-300">{errors.acceptTerms.message}</p>}

              <Button type="submit" loading={isLoading} className="!mt-2 flex w-full items-center justify-center gap-2 !rounded-lg !bg-emerald-400 !py-3 !text-sm !font-semibold !text-slate-950 shadow-[0_0_28px_rgba(16,185,129,.22)] hover:!bg-emerald-300">
                Create Account &amp; Enter Arena <ArrowUpRight size={16} />
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] text-slate-500">Or sign up with</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <OAuthButtons />

            <p className="mt-6 text-center text-xs text-slate-400">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-emerald-300 transition hover:text-emerald-200">Log In</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
