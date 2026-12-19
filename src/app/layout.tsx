import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { portfolio } from "../data/portfolio";
import "./globals.css";

const editorial = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  weight: "400",
  variable: "--editorial",
  display: "swap",
});

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--manrope",
  weight: "200 800",
  display: "swap",
});

const { name, statement, specialty, experience } = portfolio;
const title = `${name} — ${specialty} · ${experience[0].role} at ${experience[0].company}`;

export const metadata: Metadata = {
  title,
  description: statement,
  openGraph: { title, description: statement, type: "profile" },
};

export const viewport: Viewport = { themeColor: "#f7f8fe" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${editorial.variable}`}>
      <body>{children}</body>
    </html>
  );
}