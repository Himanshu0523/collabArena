import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";

import Input from "@/shared/components/Input/Input";
import Button from "@/shared/components/Button/Button";
import OAuthButtons from "../components/OAuthButtons";
import { useAuth } from "../hooks/useAuth"; 

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Check,
  X,
  Code,
} from "lucide-react";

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
  } = useForm();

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

  const getStrengthColor = () => {
    if (strengthScore <= 2) return "bg-red-500";
    if (strengthScore <= 3) return "bg-yellow-500";
    if (strengthScore <= 4) return "bg-blue-500";
    return "bg-green-500";
  };

  const getStrengthText = () => {
    if (strengthScore <= 2) return "Weak";
    if (strengthScore <= 3) return "Fair";
    if (strengthScore <= 4) return "Good";
    return "Strong";
  };

  const strengthChecks = [
    { key: "hasMinLength", label: "At least 8 characters" },
    { key: "hasUpperCase", label: "One uppercase letter" },
    { key: "hasLowerCase", label: "One lowercase letter" },
    { key: "hasNumber", label: "One number" },
    { key: "hasSpecialChar", label: "One special character" },
  ];

  const onSubmit = async (data) => {
    setLocalError("");
    clearAuthError();

    const result = await registerUser({
      username: data.username,
      email: data.email,
      password: data.password,
    });

    if (!result?.success) {
      setLocalError(result?.error || "Registration failed");
    }
  };

  const displayError = localError || authError;

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse delay-700"></div>
      </div>

      <div className="w-full max-w-6xl flex bg-gray-900/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-800 shadow-2xl relative z-10">
        
        {/* Left Interactive Section */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            
            {/* Logo and Headings */}
            <div className="mb-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-purple-500 to-blue-600 p-4 rounded-2xl shadow-lg">
                  <Code size={32} className="text-white" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
              <p className="text-gray-400">Join the arena and start competing</p>
            </div>

            {/* Error Message Render block */}
            {displayError && (
              <div className="bg-red-500/10 border border-red-500/40 rounded-lg p-4 mb-6">
                <div className="flex gap-2">
                  <X size={18} className="text-red-400 mt-0.5" />
                  <div>
                    <p className="text-red-300 font-medium">Registration Failed</p>
                    <p className="text-red-400 text-sm">{displayError}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Main Form Fields */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              
              {/* Username Input Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
                  <Input
                    placeholder="codemaster"
                    className="pl-10"
                    error={errors.username?.message}
                    {...register("username", {
                      required: "Username is required",
                      minLength: { value: 3, message: "Minimum 3 characters" },
                    })}
                  />
                </div>
              </div>

              {/* Email Address Input Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    className="pl-10"
                    error={errors.email?.message}
                    {...register("email", { required: "Email is required" })}
                  />
                </div>
              </div>

              {/* Secure Password Input Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    className="pl-10 pr-12"
                    error={errors.password?.message}
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 8, message: "Minimum 8 characters" },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white z-20"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Password Strength Meter */}
                {password && (
                  <div className="mt-3">
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full ${
                            level <= strengthScore ? getStrengthColor() : "bg-gray-700"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mb-2">
                      Password strength: <span className="ml-1 text-white font-medium">{getStrengthText()}</span>
                    </p>
                    <div className="space-y-1">
                      {strengthChecks.map(({ key, label }) => (
                        <div key={key} className="flex items-center gap-2 text-xs">
                          {passwordStrength[key] ? (
                            <Check size={12} className="text-green-400" />
                          ) : (
                            <X size={12} className="text-gray-500" />
                          )}
                          <span className={passwordStrength[key] ? "text-green-400" : "text-gray-500"}>{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Input Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10" />
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repeat password"
                    className="pl-10 pr-12"
                    error={errors.confirmPassword?.message}
                    {...register("confirmPassword", {
                      required: "Please confirm password",
                      validate: (value) => value === password || "Passwords do not match",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white z-20"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  {confirmPassword && confirmPassword === password && (
                    <Check size={18} className="absolute right-10 top-1/2 -translate-y-1/2 text-green-400 z-10" />
                  )}
                </div>
              </div>

              {/* Terms of Service Acceptance Check */}
              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 rounded border-gray-700 bg-gray-800 focus:ring-purple-500"
                    {...register("acceptTerms", { required: "You must accept terms" })}
                  />
                  <span className="text-sm text-gray-400 select-none">
                    I agree to the{" "}
                    <Link to="/terms" className="text-purple-400 hover:text-purple-300">Terms of Service</Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-purple-400 hover:text-purple-300">Privacy Policy</Link>
                  </span>
                </label>
                {errors.acceptTerms && (
                  <p className="text-red-400 text-sm mt-1">{errors.acceptTerms.message}</p>
                )}
              </div>

              {/* Core Execution Button */}
              <Button type="submit" loading={isLoading} className="w-full" size="lg">
                Create Account
              </Button>
            </form>

            {/* OAuth Strategy Breaks */}
            <div className="mt-8">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-800"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-gray-950 text-gray-500">Or continue with</span>
                </div>
              </div>
              <OAuthButtons />
            </div>

            {/* Sign In Route Link redirect */}
            <p className="text-center text-gray-400 mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium">Sign in</Link>
            </p>
          </div>
        </div>

        {/* Right Split Layout Hero Showcase */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-purple-900 to-blue-900 items-center justify-center p-12">
          <div className="text-center">
            <div className="text-8xl mb-6 select-none animate-bounce">🚀</div>
            <h2 className="text-4xl font-bold text-white mb-4">Level Up Your Skills</h2>
            <p className="text-purple-200 text-lg max-w-md leading-relaxed">
              Practice, compete, collaborate, and learn from AI-powered insights in real-time coding battles.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}