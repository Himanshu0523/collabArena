import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";
import { Eye, EyeOff, Mail, Lock, Code } from "lucide-react";

export default function LoginForm() {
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
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-10" />
      </div>
      <div className="max-w-md w-full bg-gray-900/40 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 shadow-2xl relative z-10 space-y-6">
        <div>
          <h2 className="text-center text-3xl font-bold text-white tracking-tight">Welcome back</h2>
          <p className="mt-2 text-center text-sm text-gray-400">Sign in to your account to continue</p>
        </div>
        {error && <div role="alert" className="bg-red-500/10 border border-red-500/40 text-red-400 px-4 py-3 rounded-lg text-sm">{error}</div>}
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Email address</label>
            <Input type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register("email", { required: "Email is required" })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
            <div className="relative">
              <Input type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="••••••••" error={errors.password?.message} className="pr-12" {...register("password", { required: "Password is required" })} />
              <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-300"><input type="checkbox" {...register("rememberMe")} />Remember me</label>
            <Link to="/forgot-password" className="font-medium text-blue-400 hover:text-blue-300">Forgot password?</Link>
          </div>
          <Button type="submit" loading={isLoading} size="lg" className="w-full">Sign In</Button>
        </form>
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-800" /></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-gray-950 px-2 text-gray-500">Or continue with</span></div>
        </div>
        <OAuthButtons />
        <p className="text-center text-sm text-gray-400">Don't have an account? <Link to="/register" className="font-medium text-blue-400 hover:text-blue-300">Sign up</Link></p>
      </div>
    </div>
  );
}
