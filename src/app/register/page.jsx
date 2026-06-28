import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout
      title={
        <>
          Build your
          <br />
          Portfolio.
        </>
      }
      description="Create your account and start building a professional portfolio to showcase your skills and projects."
    >
      <RegisterForm />
    </AuthLayout>
  );
}