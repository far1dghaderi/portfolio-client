import { Card } from "@/components/common/Card"
import { stackGroups } from "@/data/site"

export function Stack() {
  return (
    <Card id="stack" title="Stack">
      <dl className="divide-y divide-white/[0.07]">
        {stackGroups.map((group) => (
          <div
            key={group.title}
            className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-3 text-[15px] sm:px-5"
          >
            <dt className="text-on-surface font-semibold">{group.title}</dt>
            <dd className="text-on-surface-variant">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
