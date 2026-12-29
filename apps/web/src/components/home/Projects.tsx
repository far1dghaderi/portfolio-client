import { Card, pillClass, RowArrow, rowClass, RowText } from "@/components/common/Card"
import { CompanyLogo } from "@/components/common/CompanyLogo"
import { Icon } from "@/components/common/Icon"
import { experiences } from "@/data/cvData"
import { projects } from "@/data/projects"

const rapido = experiences[0]

export function Projects() {
  return (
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
  )
}
