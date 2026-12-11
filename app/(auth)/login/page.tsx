import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Log in" };

export default function Login() {
  return (
    <AuthShell
      prompt="New to Sayrinx?"
      switchTo={{ href: "/signup", label: "Start free trial" }}
      brief="Teammate at their desk picking up a conversation Sayrinx handed over. Calm and focused, natural light."
      card={{ title: "Answers in seconds", body: "Your customers stop waiting. Your team stops repeating." }}
    >
      <LoginForm />
    </AuthShell>
  );
}
