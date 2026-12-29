import type { ReactNode } from "react"
import { Icon } from "@/components/common/Icon"
import { cn } from "@/lib/utils"

export const rowClass =
  "group flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.04] sm:px-5"

export const pillClass =
  "text-on-surface inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold transition-colors hover:border-white/20 hover:bg-white/[0.12]"

export function Card({
  id,
  title,
  logo,
  action,
  className,
  children,
}: {
  id: string
  title: string
  logo?: ReactNode
  action?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-surface-container-lowest overflow-hidden rounded-[20px] border border-white/10"
    >
      <header className="bg-surface-container flex min-h-[68px] items-center gap-3 px-4 py-3 sm:px-5">
        {logo}
        <h2
          id={`${id}-title`}
          className="font-display text-on-surface flex-1 text-lg font-bold tracking-tight"
        >
          {title}
        </h2>
        {action}
      </header>
      <div className={cn("divide-y divide-white/[0.07]", className)}>{children}</div>
    </section>
  )
}

export function RowText({ title, children }: { title: string; children: ReactNode }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="text-on-surface text-[15px] font-semibold">{title}</span>
      <span className="text-on-surface-variant text-sm">{children}</span>
    </span>
  )
}

export function RowArrow() {
  return (
    <Icon
      name="north_east"
      className="text-outline group-hover:text-primary text-[16px] transition-colors"
    />
  )
}
