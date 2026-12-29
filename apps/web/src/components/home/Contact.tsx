import { useState } from "react"
import { Icon } from "@/components/common/Icon"
import { site } from "@/data/site"

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="flex flex-col gap-3">
      <div className="px-1">
        <h2 id="contact-title" className="font-display text-on-surface text-lg font-bold">
          Contact
        </h2>
        <p className="text-on-surface-variant text-sm">{site.responseTime}.</p>
      </div>
      <div className="bg-surface-container-lowest flex items-center rounded-[20px] border border-white/10 py-1.5 pr-1.5 pl-4 sm:pl-5">
        <a
          href={`mailto:${site.email}`}
          className="text-on-surface hover:text-primary flex min-w-0 flex-1 items-center gap-3 py-2.5 text-[15px] font-semibold transition-colors"
        >
          <Icon name="mail" className="text-outline text-[18px]" />
          <span className="truncate">{site.email}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className="text-on-surface-variant hover:text-on-surface grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/[0.08]"
        >
          <Icon
            name={copied ? "check" : "content_copy"}
            className={copied ? "text-primary text-[17px]" : "text-[17px]"}
          />
        </button>
        <span role="status" className="sr-only">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
    </section>
  )
}
