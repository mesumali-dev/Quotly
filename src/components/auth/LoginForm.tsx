"use client";

import Image from "next/image";
import { FiUser, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { useLoginForm } from "./logic";

// <======< Login Form Component >======>
export default function LoginForm() {
  const {
    showPassword,
    rememberMe,
    error,
    loading,
    handleSubmit,
    togglePasswordVisibility,
    toggleRememberMe,
  } = useLoginForm();

  return (
    <div className="w-full lg:w-[50%] flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-12 bg-[#F9FAFA] min-h-screen">
      {/* Login Card */}
      <div className="w-full max-w-105 bg-white rounded-2xl border border-slate-200/80 shadow-[0_14px_40px_-12px_rgba(5,4,3,0.08)] p-6 sm:p-9 transition-all duration-300">
        {/* Mobile Logo Header */}
        <div className="flex lg:hidden justify-center mb-6 pb-5 border-b border-slate-100">
          <Image
            src="/logo.svg"
            alt="Quotly Logo"
            width={140}
            height={35}
            className="w-35 h-auto object-contain"
            priority
          />
        </div>

        {/* Header */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-[#050403] tracking-tight">
            Welcome Back
          </h2>
          <div className="w-9 h-0.5 bg-[#F95F07] rounded-full mt-2.5 mb-2.5" />
          <p className="text-xs sm:text-sm text-gray-500">
            Sign in to continue to your Quotly portal.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email or Username */}
          <div className="space-y-1.5">
            <label
              htmlFor="username"
              className="block text-xs font-semibold text-[#050403]/85"
            >
              Email or Username
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-gray-400 pointer-events-none">
                <FiUser className="w-4 h-4" />
              </span>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
                placeholder="Enter your email or username"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-[#050403] placeholder:text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#F95F07] focus:ring-2 focus:ring-[#F95F07]/15 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-[#050403]/85"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-gray-400 pointer-events-none">
                <FiLock className="w-4 h-4" />
              </span>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                enterKeyHint="done"
                required
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-[#050403] placeholder:text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#F95F07] focus:ring-2 focus:ring-[#F95F07]/15 transition-all"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 text-gray-400 hover:text-[#F95F07] transition-colors cursor-pointer p-1 rounded"
              >
                {showPassword ? (
                  <FiEyeOff className="w-4 h-4" />
                ) : (
                  <FiEye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between pt-0.5">
            <label
              htmlFor="rememberMe"
              className="inline-flex items-center gap-2 cursor-pointer select-none"
            >
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={toggleRememberMe}
                className="w-4 h-4 rounded border-gray-300 accent-[#F95F07] cursor-pointer"
              />
              <span className="text-xs font-medium text-gray-600">Remember me</span>
            </label>
          </div>

          {/* Error message */}
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="p-3 rounded-lg border border-red-200 bg-red-50/80 text-xs text-red-600 font-medium"
            >
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="group w-full py-2.5 sm:py-3 rounded-lg bg-[#F95F07] hover:bg-[#e05506] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 shadow-[0_8px_20px_-4px_rgba(249,95,7,0.35)] hover:shadow-[0_10px_24px_-4px_rgba(249,95,7,0.45)] active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:pointer-events-none"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Signing In...</span>
                </span>
              ) : (
                <>
                  <span>Sign In</span>
                  <FiArrowRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Security / Trust Footer */}
        <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-center gap-2">
          <svg
            className="w-3.5 h-3.5 text-[#F95F07] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span className="text-[11px] text-gray-500 font-medium tracking-wide">
            Secure Access · Quotly Workspace
          </span>
        </div>
      </div>
    </div>
  );
}
