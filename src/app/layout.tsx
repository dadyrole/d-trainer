import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import AppHeader from "@/components/AppHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "d-trainer",
  description: "Учебный хаб: тренажёры и справочники по разным дисциплинам.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`dark ${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-card/40 text-xs text-muted-foreground">
          <div className="mx-auto max-w-5xl px-4 py-3">d-trainer</div>
        </footer>
      </body>
    </html>
  );
}
