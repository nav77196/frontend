"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";

import {
  registerUser,
  verifyRegisterOTP,
  clearError,
  resetOtpStep,
} from "@/redux/slices/authSlice";

import {
  googleLogin,
  githubLogin,
} from "@/services/auth.service";

import OtpForm from "./OtpForm";

export default function RegisterForm() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { loading, error, otpStep, pendingEmail, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  const handleChange = (e) => {
    if (error) dispatch(clearError());

    setPasswordError("");

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    dispatch(
      registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })
    );
  };

  const handleVerifyOtp = ({ email, otp }) => {
    dispatch(verifyRegisterOTP({ email, otp }));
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
        submitLabel="Verify & Create Account"
        loadingLabel="Creating Account..."
      />
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-slate-300">
          Start building your portfolio today.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {passwordError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {passwordError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Full Name
          </label>

          <div className="relative">
            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              name="username"
              type="text"
              required
              value={formData.username}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>
        </div>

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
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-cyan-500/20"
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
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Confirm Password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white transition hover:from-blue-500 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account"}
          {!loading && <ArrowRight size={18} />}
        </button>
      </form>

      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-700" />

        <span className="text-xs text-slate-400">
          OR CONTINUE WITH
        </span>

        <div className="h-px flex-1 bg-slate-700" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={googleLogin}
          className="flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-900/50 py-3 text-white transition hover:border-blue-500"
        >
          <FcGoogle size={22} />
          Google
        </button>

        <button
          type="button"
          onClick={githubLogin}
          className="flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-900/50 py-3 text-white transition hover:border-blue-500"
        >
          <FaGithub size={20} />
          GitHub
        </button>
      </div>

      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-cyan-400 hover:text-cyan-300"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
