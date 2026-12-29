import { Link } from "react-router-dom"
import { pillClass } from "@/components/common/Card"
import { Icon } from "@/components/common/Icon"
import { site } from "@/data/site"

// The home page has no header: the profile card does that job there.
export function Header() {
  return (
    <header className="bg-surface/85 fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] backdrop-blur-xl">
      <div className="scroll-progress bg-primary absolute inset-x-0 top-0 h-[2px]" />
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <img
            src={site.avatar}
            alt=""
            className="h-9 w-9 rounded-full object-cover"
            width={36}
            height={36}
          />
          <span className="font-display text-on-surface text-[15px] font-bold tracking-tight">
            {site.name}
          </span>
        </Link>
        <a href={`mailto:${site.email}`} className={pillClass}>
          Email me
          <Icon name="north_east" className="text-[13px]" />
        </a>
      </div>
    </header>
  )
}
