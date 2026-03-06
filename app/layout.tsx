import type { Metadata } from "next";
import { Playfair_Display, JetBrains_Mono, Crimson_Pro } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700", "900"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
});

const crimson = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson",
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "Mehul Jain — Backend Engineer",
  description: "Backend engineer specialising in scalable distributed systems, microservices, and AI-powered pipelines.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${jetbrains.variable} ${crimson.variable} bg-[#08080c] text-[#f0ede8] font-crimson overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
