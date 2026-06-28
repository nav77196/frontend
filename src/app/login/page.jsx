import { Suspense } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title={
        <>
          Welcome
          <br />
          Back.
        </>
      }
      description="Sign in to continue building your portfolio, showcase your projects, and share your work with the world."
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthLayout>
  );
}