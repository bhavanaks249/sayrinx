import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { ResetForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Reset your password" };

export default function ResetPassword() {
  return (
    <AuthShell
      prompt="Remembered it?"
      switchTo={{ href: "/login", label: "Log in" }}
      brief="Hands on a laptop or phone in an everyday setting. Close crop, natural light."
    >
      <ResetForm />
    </AuthShell>
  );
}
