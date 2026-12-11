import { Footer } from "@/components/Footer";
import { Prefs } from "@/components/Prefs";
import { Reveal } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import "@/styles/marketing.css";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <div className="page">
        {children}
        <Footer />
      </div>
      <Prefs />
      <Reveal />
      <SmoothScroll />
    </>
  );
}
