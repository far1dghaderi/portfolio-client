import { ProfileCard } from "@/components/home/ProfileCard"
import { HireCard } from "@/components/home/HireCard"
import { Projects } from "@/components/home/Projects"
import { Experience } from "@/components/home/Experience"
import { Stack } from "@/components/home/Stack"
import { Writing } from "@/components/home/Writing"
import { Contact } from "@/components/home/Contact"

export function HomePage() {
  return (
    <div className="mx-auto grid max-w-lg gap-5 px-4 pt-4 sm:pt-6 md:max-w-5xl md:grid-cols-[minmax(0,11fr)_minmax(0,12fr)] md:items-start md:gap-7 md:px-6">
      {/* Pinned only when the viewport is tall enough to show the whole card. */}
      <div className="enter md:[@media(min-height:680px)]:sticky md:[@media(min-height:680px)]:top-6">
        <ProfileCard />
      </div>
      <div className="enter flex min-w-0 flex-col gap-5">
        <HireCard />
        <Projects />
        <Experience />
        <Stack />
        <Writing />
        <Contact />
      </div>
    </div>
  )
}
