import type { Metadata } from "next";
import { site } from "@/data/site";
import "./globals.css";
import "./editorial.css";
import "./visuals.css";
import "./careers.css";
import "./text-interludes.css";
import "./samples.css";

export const metadata: Metadata = {
  title: `${site.brand} — Digital Design & Development Agency`,
  description: site.hero.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var saved=localStorage.getItem('buniyad-theme');document.documentElement.dataset.theme=saved==='dark'||saved!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
