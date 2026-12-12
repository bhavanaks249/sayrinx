import type { Metadata } from "next";
import photo from "@/assets/photos/reset-laptop-DgoyKNgPiFQ.webp";
import { AuthShell } from "@/components/AuthShell";
import { ResetForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Reset your password" };

export default function ResetPassword() {
  return (
    <AuthShell
      prompt="Remembered it?"
      switchTo={{ href: "/login", label: "Log in" }}
      photo={photo}
      alt="Close-up of hands typing on a laptop."
    >
      <ResetForm />
    </AuthShell>
  );
}
