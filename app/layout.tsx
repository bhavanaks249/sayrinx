import type { Metadata } from "next";
import Script from "next/script";
import { Tilt_Warp, Urbanist } from "next/font/google";
import "../styles/tokens.css";
import "../styles/base.css";
import { WaveDisc } from "@/components/WaveDisc";

// Tilt Warp: display and H1–H3 only (33px and up). Urbanist: everything else.
const tiltWarp = Tilt_Warp({ subsets: ["latin"], variable: "--font-tilt-warp", display: "swap" });
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Sayrinx · Answers for every visitor", template: "%s · Sayrinx" },
  description:
    "Sayrinx learns your business from your site and docs, then answers visitors in seconds and hands the tricky ones to your team.",
  // Preview build: placeholder prices, photos and draft legal pages. Remove at launch.
  robots: { index: false, follow: false },
};

// Runs before paint: the visitor's saved choice (components/Prefs.tsx), else the system setting. No flash of the wrong theme.
// Then the loading intro (base.css "Loading intro"): every full load with motion on and no jump link; it holds
// until the page and fonts have loaded, at least 1.2s and at most 3s, then reveals.
const PREFS = `try{var d=document.documentElement,m=function(q){return matchMedia(q).matches};
d.dataset.theme=localStorage.getItem("theme")||(m("(prefers-color-scheme: dark)")?"dark":"light");
d.dataset.motion=localStorage.getItem("motion")||(m("(prefers-reduced-motion: reduce)")?"reduce":"full")}catch(e){}
try{if(d.dataset.motion!=="reduce"&&!location.hash){d.dataset.intro="hold";
var t0=Date.now(),go=0,reveal=function(){if(go)return;go=1;setTimeout(function(){d.dataset.intro="reveal";
setTimeout(function(){delete d.dataset.intro},900)},Math.max(0,1200-(Date.now()-t0)))},left=2,one=function(){--left||reveal()};
addEventListener("load",one,{once:true});(document.fonts&&document.fonts.ready||Promise.resolve()).then(one);setTimeout(reveal,3000)}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme and data-motion are set by the script before React hydrates, so the server can't match them.
    <html lang="en" className={`${tiltWarp.variable} ${urbanist.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <div className="intro-splash" aria-hidden="true">
          <WaveDisc logo />
        </div>
        <Script id="prefs" strategy="beforeInteractive">{PREFS}</Script>
      </body>
    </html>
  );
}
