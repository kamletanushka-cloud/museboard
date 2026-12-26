import type { Metadata, Viewport } from "next";
import { Playfair_Display, Pinyon_Script, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const script = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["400"],
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "700", "900"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f6f0e6",
};

export const metadata: Metadata = {
  title: "Museboard — A moodboard for your muses",
  description:
    "Museboard is a digital archive and fashion-editorial gallery for collecting images, moods, collections and beautiful things.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={
          serif.variable +
          " " +
          script.variable +
          " " +
          sans.variable +
          " " +
          mono.variable
        }
      >
        {children}
      </body>
    </html>
  );
}