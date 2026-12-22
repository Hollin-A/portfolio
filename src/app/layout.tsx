import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hollin.dev"),
  title: profile.metadata.title,
  description: profile.metadata.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: profile.metadata.title,
    description: profile.metadata.description,
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.metadata.title,
    description: profile.metadata.description,
  },
};

// Runs before first paint: stored choice wins, else the system setting.
const themeScript =
  '(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}' +
  'if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}' +
  'document.documentElement.setAttribute("data-theme",t)})()';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: constant theme script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background font-sans text-[1rem] leading-[1.6] text-text">
        {children}
      </body>
    </html>
  );
}
