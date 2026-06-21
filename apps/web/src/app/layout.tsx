import type { Metadata } from "next"
import { Geist } from "next/font/google"
import Link from "next/link"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = {
  title: "Travel AI — Find your next trip from Luxembourg",
  description:
    "We find the best European trips from Luxembourg. Optimal dates, real prices, door-to-door planning.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <header className="border-b border-slate-100">
          <nav className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
            <Link href="/" className="text-sm font-semibold tracking-tight text-slate-900">
              Travel AI
            </Link>
            <Link
              href="/plan"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Plan a trip
            </Link>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-100">
          <div className="mx-auto max-w-5xl px-6 h-12 flex items-center">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Travel AI. Prices are estimates only.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
