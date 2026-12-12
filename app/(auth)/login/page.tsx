import type { Metadata } from "next";
import photo from "@/assets/photos/office-desks-nFLmPAf9dVc.webp";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Log in" };

export default function Login() {
  return (
    <AuthShell
      prompt="New to Sayrinx?"
      switchTo={{ href: "/signup", label: "Start free trial" }}
      photo={photo}
      alt="Woman working at a computer beside her colleagues in a bright office."
      card={{ title: "Answers in seconds", body: "Your customers stop waiting. Your team stops repeating." }}
    >
      <LoginForm />
    </AuthShell>
  );
}
