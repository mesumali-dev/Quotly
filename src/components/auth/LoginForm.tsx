"use client";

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
    <div className="w-full lg:w-[42%] flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-10 xl:p-12 bg-[#f8f8f7] lg:h-screen lg:overflow-y-auto">
      {/* Floating Login Card */}
      <div className="w-full max-w-110 my-auto bg-white rounded-2xl border border-gray-100 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-9 lg:p-10 transition-all duration-300">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-7">
          <h2 className="text-2xl sm:text-3xl font-playfair font-medium text-dark tracking-tight">
            Welcome Back
          </h2>
          <div className="w-10 sm:w-11 h-[2.5px] bg-[#b3802b] rounded-full mx-auto mt-2.5 sm:mt-3 mb-2 sm:mb-2.5" />
          <p className="text-xs sm:text-sm text-muted">
            Sign in to access your portal.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4.5">
          {/* Email or Username */}
          <div className="space-y-1">
            <label
              htmlFor="username"
              className="block text-[11px] sm:text-xs font-medium text-[#374151]"
            >
              Email or Username
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-gray-400 pointer-events-none">
                <FiUser className="w-4 h-4" />
              </span>
              <input
                id="username"
                name="username"
                type="text"
                required
                placeholder="Enter your email or username"
                className="w-full pl-9 pr-3.5 py-2 sm:py-2.5 rounded-lg border border-gray-200 bg-white text-xs sm:text-sm text-dark placeholder:text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#b3802b] focus:ring-2 focus:ring-[#b3802b]/15 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label
              htmlFor="password"
              className="block text-[11px] sm:text-xs font-medium text-[#374151]"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-gray-400 pointer-events-none">
                <FiLock className="w-4 h-4" />
              </span>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter your password"
                className="w-full pl-9 pr-9 py-2 sm:py-2.5 rounded-lg border border-gray-200 bg-white text-xs sm:text-sm text-dark placeholder:text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#b3802b] focus:ring-2 focus:ring-[#b3802b]/15 transition-all"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? (
                  <FiEyeOff className="w-4 h-4" />
                ) : (
                  <FiEye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between pt-1">
            <label
              className="flex items-center gap-2.5 cursor-pointer group select-none"
              onClick={toggleRememberMe}
            >
              <div
                className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors ${
                  rememberMe
                    ? "bg-[#b3802b] border-[#b3802b]"
                    : "border-gray-300 bg-white"
                }`}
              >
                {rememberMe && (
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="2 6 5 9 10 3" />
                  </svg>
                )}
              </div>
              <span className="text-xs text-[#374151]">Remember me</span>
            </label>

            <button
              type="button"
              className="text-xs font-medium text-[#b3802b] hover:underline hover:text-[#976a1e] transition-colors cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {/* Error message */}
          {error && (
            <div className="p-3 rounded-lg border border-red-200 bg-red-50/80 text-xs text-red-600 font-medium">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-1.5">
            <button
              type="submit"
              disabled={loading}
              className="group w-full py-2.5 sm:py-3 rounded-lg bg-black hover:bg-neutral-950 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 border border-[#b3802b]/25 hover:border-[#b3802b]/55 shadow-[0_8px_22px_-4px_rgba(179,128,43,0.35)] hover:shadow-[0_12px_28px_-3px_rgba(179,128,43,0.55)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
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
                  <span>SIGN IN</span>
                  <FiArrowRight className="w-4 h-4 text-white group-hover:text-[#D4B84F] transition-all duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Security / Trust Footer */}
        <div className="mt-7 sm:mt-8 pt-1 sm:pt-2 flex flex-col items-center">
          <svg
            className="w-4 h-4 text-[#b3802b] mb-2.5 sm:mb-3"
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
          <div className="w-full flex items-center gap-2 sm:gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[10px] sm:text-[11px] text-muted font-normal tracking-wide whitespace-nowrap">
              Secure Access • Professional Workspace
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
