import type { ReactNode } from "react"
import { useLocation } from "react-router-dom"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  return (
    <div className="font-body text-on-surface bg-background relative min-h-screen overflow-x-clip antialiased">
      <a
        href="#main"
        className="focus:bg-on-surface focus:text-surface sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      {pathname === "/" ? null : <Header />}
      <main id="main" className="relative">
        {children}
      </main>
      <Footer />
    </div>
  )
}
