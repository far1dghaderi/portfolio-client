import { site } from "@/data/site"

export function Footer() {
  return (
    <footer className="text-outline px-5 pt-12 pb-8 text-center text-xs">
      © {new Date().getFullYear()} {site.name}
    </footer>
  )
}
