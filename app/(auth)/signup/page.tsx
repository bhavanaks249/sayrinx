import type { Metadata } from "next";
import photo from "@/assets/photos/signup-bakery-b5kN9ClBRNU.webp";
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
      photo={photo}
      alt="Bakery owner behind her counter, looking over the pastries on display."
      card={{ title: "Live in minutes", body: "Add your site, paste one line of code, then fine-tune any time." }}
    >
      <SignupForm />
    </AuthShell>
  );
}
