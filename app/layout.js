import "./globals.css";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "HackVerse 2026 | Premier 36-Hour Hackathon",
  description:
    "Join 500+ top developers, designers, and innovators at HackVerse 2026. 36 hours of non-stop building, $15,000+ in prizes, and workshops in AI, Web3, HealthTech & Open Innovation.",
  keywords: [
    "Hackathon",
    "Next.js 15",
    "React",
    "AI Agents",
    "Web3",
    "Developer Competition",
    "HackVerse 2026",
  ],
  authors: [{ name: "HackVerse Team" }],
  openGraph: {
    title: "HackVerse 2026 | Premier 36-Hour Hackathon",
    description:
      "Join 500+ top developers for 36 hours of building and $15,000+ in rewards.",
    url: "https://hackverse2026.vercel.app",
    siteName: "HackVerse 2026",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${jakarta.variable}`}
    >
      <body className="antialiased selection:bg-indigo-500 selection:text-white">
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
