import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Swords,
  Trophy,
  Zap,
} from "lucide-react";

import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

const highlights = [
  {
    icon: Swords,
    title: "Live 1v1 coding battles",
    description: "Compete head-to-head in real-time problem solving.",
  },
  {
    icon: Zap,
    title: "Instant code execution",
    description: "Run solutions and track test results as you work.",
  },
  {
    icon: Trophy,
    title: "Climb the ELO ladder",
    description: "Turn every verified match into measurable progress.",
  },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error, clearAuthError, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const onSubmit = async (data) => {
    clearAuthError();
    await login(data);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080f17] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 bottom-[-8rem] h-[28rem] w-[28rem] rounded-full bg-emerald-500/[0.13] blur-[120px]" />
        <div className="absolute -right-32 top-[-9rem] h-[32rem] w-[32rem] rounded-full bg-teal-400/[0.12] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.12) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
            maskImage: "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />
        <div className="absolute right-[12%] top-[16%] h-56 w-56 rotate-45 border border-emerald-300/10" />
        <div className="absolute bottom-[12%] left-[7%] h-40 w-40 rotate-45 border border-cyan-300/10" />
        {[0, 1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className="absolute h-1 w-1 rounded-full bg-emerald-300/70 shadow-[0_0_12px_rgba(52,211,153,.8)]"
            style={{ left: `${8 + dot * 15}%`, top: `${18 + (dot % 3) * 23}%` }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/[0.12] bg-slate-900/55 shadow-[0_28px_100px_rgba(0,0,0,.42)] backdrop-blur-2xl lg:grid-cols-[minmax(0,1.2fr)_minmax(390px,.8fr)]">
        <section className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-3 rounded-xl text-lg font-semibold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/30 bg-emerald-300/10 text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,.18)]">
              <Code2 size={25} />
            </span>
            <span className="whitespace-nowrap">
              CodeCollab <span className="text-emerald-300">Arena</span>
            </span>
          </Link>

          <div className="my-12 max-w-xl lg:my-0 lg:py-16">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Competitive coding, in real time
            </p>
            <h1 className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Welcome back.
              <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                Your arena awaits.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">
              Sign in to pick up where you left off, challenge another developer and keep building your competitive edge.
            </p>

            <div className="mt-10 space-y-5">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-300/[0.08] text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,.08)] transition group-hover:border-emerald-300/50 group-hover:bg-emerald-300/[0.13]">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">{title}</h2>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} className="text-emerald-300" />
            Secure sign-in · Your session is protected
          </div>
        </section>

        <section className="flex items-center justify-center border-t border-white/[0.08] bg-slate-950/35 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
          <div className="w-full max-w-md rounded-2xl border border-white/[0.14] bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,.28)] backdrop-blur-xl sm:p-8">
            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-300/10 text-emerald-300">
                <LockKeyhole size={21} />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Sign In</h2>
              <p className="mt-2 text-sm text-slate-400">Welcome back. Enter your account details.</p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] p-3 text-sm text-rose-200"
              >
                <p className="font-semibold">Unable to sign in</p>
                <p className="mt-1">{error}</p>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              aria-label="Sign in form"
            >
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <Input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="!rounded-lg !border-white/15 !bg-slate-950/35 !py-2.5 !pl-10 !pr-3 !text-sm focus:!border-emerald-300/50 focus:!ring-emerald-300/20"
                    error={errors.email?.message}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="!rounded-lg !border-white/15 !bg-slate-950/35 !py-2.5 !pl-10 !pr-12 !text-sm focus:!border-emerald-300/50 focus:!ring-emerald-300/20"
                    error={errors.password?.message}
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 8, message: "Password must be at least 8 characters" },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="flex cursor-pointer select-none items-center gap-2 text-xs text-slate-400">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-white/20 bg-slate-900 accent-emerald-400 focus:ring-emerald-300/30"
                    {...register("rememberMe")}
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-emerald-300 transition hover:text-emerald-200"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                loading={isLoading}
                size="lg"
                className="!mt-2 flex w-full items-center justify-center gap-2 !rounded-lg !bg-emerald-400 !py-3 !text-sm !font-semibold !text-slate-950 shadow-[0_0_28px_rgba(16,185,129,.22)] hover:!bg-emerald-300"
              >
                Sign In to Arena <ArrowUpRight size={16} />
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] text-slate-500">Or continue with</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <OAuthButtons />

            <p className="mt-6 text-center text-xs text-slate-400">
              <CheckCircle2 size={13} className="mr-1 inline text-emerald-300" />
              New to CodeCollab Arena?{" "}
              <Link to="/register" className="font-semibold text-emerald-300 transition hover:text-emerald-200">
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
