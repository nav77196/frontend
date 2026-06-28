"use client";

import AuthBackground from "./AuthBackground";

export default function AuthLayout({
  children,
  title,
  description,
}) {
  return (
    <>
      <AuthBackground />

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/30" />

      <main className="relative z-10 flex min-h-screen">
        {/* Left Side */}
        <section className="hidden lg:flex w-1/2 flex-col justify-center px-24">
          <h1 className="text-6xl font-bold text-white leading-tight">
            {title}
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            {description}
          </p>
        </section>

        {/* Right Side */}
        <section className="flex w-full items-center justify-center px-6 lg:w-1/2">
          <div className="w-full max-w-md rounded-3xl border border-cyan-400/10 bg-white/5 p-10 backdrop-blur-2xl shadow-[0_0_60px_rgba(59,130,246,0.15)]">
            {children}
          </div>
        </section>
      </main>
    </>
  );
}