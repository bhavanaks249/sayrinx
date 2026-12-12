import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { SignupForm } from "@/components/AuthForms";

export const metadata: Metadata = {
  title: "Start your free trial",
  description: "Try Sayrinx free for 14 days. No card needed.",
};

export default function Signup() {
  return (
    <AuthShell
      prompt="Have an account?"
      switchTo={{ href: "/login", label: "Log in" }}
      brief="Owner at work in their own space, mid-moment. Keep the larger side calm."
      card={{ title: "Live in minutes", body: "Add your site, paste one line of code, then fine-tune any time." }}
    >
      <SignupForm />
    </AuthShell>
  );
}
