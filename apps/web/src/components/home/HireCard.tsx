import { Icon } from "@/components/common/Icon"
import { site } from "@/data/site"

const button =
  "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold whitespace-nowrap transition-colors"

export function HireCard() {
  return (
    <section
      aria-labelledby="hire-title"
      className="border-primary/30 from-primary/20 to-surface-container-lowest flex flex-col gap-5 rounded-[20px] border bg-gradient-to-br to-70% p-5 sm:p-6"
    >
      <div className="flex flex-col gap-2.5">
        <h2
          id="hire-title"
          className="font-display text-on-surface text-3xl leading-tight font-bold tracking-tight sm:text-4xl"
        >
          Have something in mind? <span className="text-primary block">Let's build it.</span>
        </h2>
        <p className="text-on-surface-variant">{site.availability}.</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <a
          href={`mailto:${site.email}`}
          className={`${button} bg-primary text-on-primary hover:bg-primary-fixed-dim`}
        >
          Email me
          <Icon name="north_east" className="text-[15px]" />
        </a>
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} text-on-surface border border-white/15 bg-white/[0.06] hover:bg-white/[0.12]`}
        >
          Résumé
          <Icon name="file_download" className="text-[15px]" />
        </a>
      </div>
    </section>
  )
}
