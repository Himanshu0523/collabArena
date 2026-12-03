import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Code,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    login,
    isLoading,
    error,
    clearAuthError,
  } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false // Provide standard default layout states
    }
  });

  const onSubmit = async (data) => {
    clearAuthError();
    // data now cleanly includes the rememberMe boolean value to pass down to your API pipeline
    await login(data);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */} 
      <div className="absolute inset-0 overflow-hidden"> 
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" /> 
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse delay-700" /> 
      </div>

      <div className="w-full max-w-6xl flex bg-gray-900/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-800 shadow-2xl relative z-10">
        {/* Left Side */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="mb-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-2xl shadow-lg">
                  <Code size={32} className="text-white" />
                </div>
              </div>

              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome Back
              </h1>

              <p className="text-gray-400">
                Sign in to continue coding
              </p>
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/40 rounded-lg p-4 mb-6">
                <p className="text-red-400 text-sm font-medium">
                  Login Failed
                </p>
                <p className="text-red-300 text-sm mt-1">
                  {error}
                </p>
              </div>
            )}

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
            >
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  />

                  <Input
                    type="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    className="pl-10"
                    {...register("email", {
                      required: "Email is required",
                    })}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10"
                  />

                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    error={errors.password?.message}
                    className="pl-10 pr-12"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white z-10"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="rounded bg-gray-800 border-gray-700 text-blue-500 focus:ring-blue-500/30"
                    {...register("rememberMe")}
                  />
                  <span className="text-sm text-gray-400">
                    Remember me
                  </span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button mapping state loading criteria */}
              <Button
                type="submit"
                loading={isLoading}
                size="lg"
                className="w-full"
              >
                Sign In
              </Button>
            </form>

            {/* Divider */}
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-800" />
                </div>

                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-gray-900 text-gray-500">
                    Or continue with
                  </span>
                </div>
              </div>

              <OAuthButtons />
            </div>

            {/* Register redirection route */}
            <p className="text-center text-gray-400 mt-6">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Right Branding Section */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-900 to-purple-900 items-center justify-center p-12">
          <div className="text-center">
            <div className="text-8xl mb-6">⚔️</div>

            <h2 className="text-4xl font-bold text-white mb-4">
              CodeCollab Arena
            </h2>

            <p className="text-blue-200 text-lg max-w-md">
              Challenge developers worldwide in real-time coding battles and level up your programming skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}