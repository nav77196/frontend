"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

import { refreshSession } from "@/redux/slices/authSlice";

export default function AuthCallback() {
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const authenticate = async () => {
      try {
        await dispatch(refreshSession()).unwrap();
        router.replace("/dashboard");
      } catch {
        router.replace("/login");
      }
    };

    authenticate();
  }, [dispatch, router]);

  return (
    <div className="flex h-screen items-center justify-center bg-slate-950 text-white">
      Signing you in...
    </div>
  );
}
