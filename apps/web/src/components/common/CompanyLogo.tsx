import type { Experience } from "@/types/cv"

// White tile: most company logos are drawn for light backgrounds.
export function CompanyLogo({ experience }: { experience: Experience }) {
  return (
    <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px] bg-white">
      <span className="text-surface absolute inset-0 grid place-items-center text-lg font-bold">
        {experience.company.charAt(0)}
      </span>
      {experience.logo ? (
        <img
          src={experience.logo}
          alt=""
          className="relative h-full w-full bg-white object-contain p-1.5"
          onError={(event) => {
            event.currentTarget.style.display = "none"
          }}
        />
      ) : null}
    </span>
  )
}
