"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { clearError } from "@/redux/slices/authSlice";

export default function OtpForm({
  email,
  onVerify,
  onBack,
  submitLabel = "Verify",
  loadingLabel = "Verifying...",
}) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [otp, setOtp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onVerify({ email, otp });
  };

  const handleOtpChange = (e) => {
    if (error) dispatch(clearError());
    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
          <ShieldCheck size={24} />
        </div>

        <h1 className="text-3xl font-bold text-white">Check your email</h1>

        <p className="mt-2 text-sm text-slate-300">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-white">{email}</span>
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Verification code
          </label>

          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            maxLength={6}
            value={otp}
            onChange={handleOtpChange}
            placeholder="000000"
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 py-3 text-center text-lg tracking-[0.4em] text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-cyan-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white transition hover:from-blue-500 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? loadingLabel : submitLabel}
          {!loading && <ArrowRight size={18} />}
        </button>
      </form>

      <button
        type="button"
        onClick={onBack}
        className="w-full text-sm text-slate-400 transition hover:text-white"
      >
        Back
      </button>
    </div>
  );
}
