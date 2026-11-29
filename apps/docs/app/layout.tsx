// apps/docs/app/layout.tsx

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Anton, Bangers, Inter } from "next/font/google";
import { CursorDock, CursorProvider } from "@swirski/ui";
import { DocsTheme } from "../components/DocsTheme";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const bangers = Bangers({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bangers",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Swirski UI",
  description: "Documentation for @swirski/ui.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${anton.variable} ${bangers.variable} ${inter.variable} font-inter`}
      >
        <DocsTheme>
          <CursorProvider>
            <Link
              href="/beta"
              className="block border-b border-docs-ink bg-docs-paper px-4 py-2 text-center text-sm font-bold text-docs-ink underline underline-offset-4"
            >
              Swirski UI 2.0 Beta documentation
            </Link>
            <CursorDock />
            {children}
          </CursorProvider>
        </DocsTheme>
      </body>
    </html>
  );
}
