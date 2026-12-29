import { useRef } from "react"
import { Icon } from "@/components/common/Icon"
import { contactLinks } from "@/data/contact"
import { education } from "@/data/cvData"
import { aboutParagraphs, site } from "@/data/site"

const inlineLink =
  "text-on-surface decoration-primary/60 hover:decoration-primary font-semibold underline underline-offset-4 transition-colors"

export function ProfileCard() {
  const story = useRef<HTMLDialogElement>(null)

  return (
    <section
      id="about"
      aria-label={`About ${site.name}`}
      className="bg-surface-container-lowest relative isolate overflow-hidden rounded-[20px] border border-white/10"
    >
      <div className="absolute inset-x-0 top-0 -z-10">
        <img
          src={site.avatar}
          alt={`Portrait of ${site.name}`}
          className="aspect-[4/5] w-full object-cover"
          width={500}
          height={625}
          fetchPriority="high"
        />
        <div className="from-surface-container-lowest via-surface-container-lowest/80 absolute inset-x-0 -bottom-px h-[45%] bg-gradient-to-t via-30% to-transparent" />
      </div>

      {/* Percentage padding follows the card width, so the text always starts below the face. */}
      <div className="flex flex-col items-center gap-4 px-5 pt-[96%] pb-7 text-center">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white">
            {site.name}
          </h1>
          <p className="text-on-surface text-[15px]">
            {site.role} · {site.location}
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-1.5" aria-label="Contact and social links">
          {contactLinks.map(({ id, name, url, icon: SocialIcon }) => (
            <li key={id}>
              <a
                href={url}
                target={id === "email" ? undefined : "_blank"}
                rel={id === "email" ? undefined : "noopener noreferrer"}
                aria-label={name}
                title={name}
                className="text-on-surface hover:border-primary/60 hover:text-primary grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.07] transition-colors"
              >
                <SocialIcon aria-hidden="true" className="text-lg" />
              </a>
            </li>
          ))}
        </ul>

        <p className="text-on-surface-variant max-w-sm text-[15px] leading-relaxed">
          Founder of{" "}
          <a
            href="https://rapidoteam.com"
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLink}
          >
            Rapido Team
          </a>
          . I build backends that hold up, and the products on top of them.{" "}
          <button type="button" onClick={() => story.current?.showModal()} className={inlineLink}>
            My story
          </button>
        </p>
      </div>

      <dialog
        ref={story}
        aria-labelledby="story-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="bg-surface-container-low text-on-surface m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-[20px] border border-white/10 p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 id="story-title" className="font-display text-2xl font-bold tracking-tight">
              My story
            </h2>
            <button
              type="button"
              onClick={() => story.current?.close()}
              aria-label="Close"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] transition-colors hover:bg-white/10"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          </div>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-on-surface-variant leading-relaxed">
              {paragraph}
            </p>
          ))}
          <h3 className="font-display mt-2 text-lg font-bold">Education</h3>
          <ul className="flex flex-col gap-4">
            {education.map((item) => (
              <li key={item.id} className="text-on-surface-variant text-sm">
                <span className="text-on-surface block text-[15px] font-semibold">
                  {item.position}
                </span>
                {item.institution} · {item.period}
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </section>
  )
}
