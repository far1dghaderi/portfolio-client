import { Card, rowClass, RowText } from "@/components/common/Card"
import { CompanyLogo } from "@/components/common/CompanyLogo"
import { Icon } from "@/components/common/Icon"
import { experiences } from "@/data/cvData"

export function Experience() {
  return (
    <Card id="experience" title="Experience">
      {experiences.map((job) => (
        <details key={job.id} className="group/job">
          <summary
            className={`${rowClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
          >
            <CompanyLogo experience={job} />
            <RowText title={job.company}>
              {job.position}
              <span className="text-outline block text-[13px]">{job.period}</span>
            </RowText>
            <Icon
              name="plus"
              className="text-outline group-hover:text-primary text-[18px] transition group-open/job:rotate-45"
            />
          </summary>
          <div className="text-on-surface-variant flex flex-col gap-3 px-4 pt-1 pb-5 text-[15px] leading-relaxed sm:px-5">
            <p className="text-outline text-sm">{job.companyType}</p>
            <p>{job.description}</p>
            {job.highlights?.length ? (
              <ul className="marker:text-primary flex list-disc flex-col gap-1.5 pl-5">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            <p className="text-outline text-sm">{job.tools.join(" · ")}</p>
          </div>
        </details>
      ))}
    </Card>
  )
}
