import { Prefs } from "@/components/Prefs";
import "@/styles/marketing.css";

// Log in, Sign up and Reset password: no site header or footer, so nothing competes with the form.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <div className="page">{children}</div>
      <Prefs />
    </>
  );
}
