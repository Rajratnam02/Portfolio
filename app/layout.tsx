import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Rock_Salt } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-label",
});

const rockSalt = Rock_Salt({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-rock-salt",
});

export const metadata: Metadata = {
  title: "Raj Ratnam — Portfolio Press Kit",
  description:
    "CS & Engineering undergraduate at IIIT Ranchi. Full-Stack Developer focused on scalable web applications and real-time systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${rockSalt.variable}`}
    >
      <body className="bg-paper-white text-press-ink antialiased selection:bg-press-ink selection:text-paper-white">
        {children}
      </body>
    </html>
  );
}
