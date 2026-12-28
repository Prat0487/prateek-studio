import type { Metadata } from "next";
import { LoginView } from "@/components/auth/login-view";

export const metadata: Metadata = {
  title: "Admin Sign In",
  description: "Sign in to manage inquiries, notes, and newsletter subscribers.",
};

export default function LoginPage() {
  return <LoginView />;
}
