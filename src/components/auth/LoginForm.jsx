"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  loginUser,
  verifyLoginOtp,
  clearError,
  resetOtpStep,
} from "@/redux/slices/authSlice";
import { googleLogin, githubLogin } from "@/services/auth.service";
import OtpForm from "./OtpForm";

const oauthErrorMessages = {
  oauth_failed: "Social login failed. Please try again.",
  github_auth_failed: "GitHub login failed. Please try again.",
  google_auth_failed: "Google login failed. Please try again.",
  github_no_email: "GitHub account has no public email. Please add one.",
  github_no_code: "GitHub authorization was cancelled.",
  google_no_code: "Google authorization was cancelled.",
};

export default function LoginForm() {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const oauthError = searchParams.get("error");

  const { loading, error, otpStep, pendingEmail, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  const handleChange = (e) => {
    if (error) dispatch(clearError());

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  const handleVerifyOtp = ({ email, otp }) => {
    dispatch(verifyLoginOtp({ email, otp }));
  };

  const handleBack = () => {
    dispatch(resetOtpStep());
  };

  if (otpStep && pendingEmail) {
    return (
      <OtpForm
        email={pendingEmail}
        onVerify={handleVerifyOtp}
        onBack={handleBack}
        submitLabel="Verify & Sign In"
        loadingLabel="Signing In..."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Snapfolio
        </h1>

        <p className="text-sm text-slate-300">
          Welcome back! Sign in to continue.
        </p>
      </div>

      {(error || oauthError) && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {error ||
            oauthErrorMessages[oauthError] ||
            "Login failed. Please try again."}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Email
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              required
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm text-cyan-400 hover:text-cyan-300"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing In..." : "Continue"}
          {!loading && <ArrowRight size={18} />}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>

        <div className="relative flex justify-center text-sm">
          <span className="bg-transparent px-4 text-slate-400">
            OR CONTINUE WITH
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={googleLogin}
          type="button"
          className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 py-3 text-white transition hover:bg-white/10"
        >
          <FcGoogle size={22} />
          Google
        </button>

        <button
          onClick={githubLogin}
          type="button"
          className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 py-3 text-white transition hover:bg-white/10"
        >
          <FaGithub size={20} />
          GitHub
        </button>
      </div>

      <p className="text-center text-sm text-slate-400">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-cyan-400 hover:text-cyan-300"
        >
          Create Account
        </Link>
      </p>
    </div>
  );
}
