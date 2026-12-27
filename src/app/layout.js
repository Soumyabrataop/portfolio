import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BannaEffect from "@/components/BannaEffect";
import ApparelyPreloader from "@/components/ApparelyPreloader";

const themeInitScript =
  'try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}';

export const metadata = {
  title: "Soumyabrata Mukherjee | Portfolio",
  description: "Security researcher, CTF player, AI/ML and open-source developer.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f48bd8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f10" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased text-[var(--ink)] transition-colors duration-200">
        {/* GPU-composited fixed sky layer avoids full-page scroll repaints */}
        <div aria-hidden="true" className="sky-backdrop" />
        <ApparelyPreloader />
        <div className="relative z-10 min-h-screen flex flex-col text-[var(--ink)] transition-colors duration-200">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <BannaEffect />
        </div>
      </body>
    </html>
  );
}
