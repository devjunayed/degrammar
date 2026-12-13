import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import { I18nProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Grammatik-Training",
  description: "German grammar by level: lessons with tables, quizzes, AI explanations, weakness detection and drill. English and Bengali.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem("grammatik-theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t;var l=localStorage.getItem("grammatik-lang");if(l==="bn"||l==="en")document.documentElement.lang=l}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <I18nProvider>
          <SiteHeader />
          <main className="shell">{children}</main>
        </I18nProvider>
      </body>
    </html>
  );
}
