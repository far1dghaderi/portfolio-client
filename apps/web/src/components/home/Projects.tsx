import { Card, pillClass, RowArrow, rowClass, RowText } from "@/components/common/Card"
import { CompanyLogo } from "@/components/common/CompanyLogo"
import { Icon } from "@/components/common/Icon"
import { experiences } from "@/data/cvData"
import { inboxShots, projects } from "@/data/projects"

const rapido = experiences[0]

export function Projects() {
  return (
    <>
      <Card
        id="projects"
        title="Rapido Team"
        logo={<CompanyLogo experience={rapido} />}
        action={
          <a href={rapido.url} target="_blank" rel="noopener noreferrer" className={pillClass}>
            Website
            <Icon name="north_east" className="text-[13px]" />
          </a>
        }
      >
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={rowClass}
          >
            <img
              src={project.image}
              alt=""
              className="h-11 w-16 shrink-0 rounded-lg object-cover object-top"
            />
            <RowText title={project.title}>{project.tagline}</RowText>
            <RowArrow />
          </a>
        ))}
      </Card>

      <section aria-labelledby="shots-title" className="flex flex-col gap-3">
        <div className="px-1">
          <h2 id="shots-title" className="font-display text-on-surface text-lg font-bold">
            Inside the inbox
          </h2>
          <p className="text-on-surface-variant text-sm">
            Built for a client who stays unnamed. The data shown is invented.
          </p>
        </div>
        <ul
          tabIndex={0}
          aria-label="Inbox screenshots"
          className="flex snap-x snap-mandatory [scrollbar-width:thin] [scrollbar-color:var(--color-outline-variant)_transparent] gap-3 overflow-x-auto rounded-[20px] pb-3"
        >
          {inboxShots.map((shot) => (
            <li key={shot.src} className="w-[85%] shrink-0 snap-start">
              <figure className="flex flex-col gap-2">
                <img
                  src={shot.src}
                  alt={`Messaging inbox: ${shot.label}`}
                  loading="lazy"
                  width={1440}
                  height={900}
                  className="h-auto w-full rounded-[14px] border border-white/10"
                />
                <figcaption className="text-on-surface-variant px-1 text-sm">
                  {shot.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
