import { Link } from "@tanstack/react-router"
import { Fragment } from "react"
import {
  BRANCH_STYLES,
  STATUS_META,
  branchLabel,
  chipBase,
} from "./branch-styles"
import type { BranchId, ConfidenceStatus } from "@/lib/genealogy"
import { getPersonById } from "@/lib/genealogy"
import { cn } from "@/lib/utils"

export function BranchDot({
  branch,
  className,
}: {
  branch: BranchId
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-full",
        BRANCH_STYLES[branch].dot,
        className
      )}
    />
  )
}

/** A family line as quiet inline metadata: colored dot plus its name. */
export function BranchTag({
  branch,
  label,
  className,
}: {
  branch: BranchId
  label?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap",
        className
      )}
    >
      <BranchDot branch={branch} className="size-2" />
      {label ?? branchLabel(branch)}
    </span>
  )
}

export function StatusChip({
  status,
  className,
}: {
  status: ConfidenceStatus
  className?: string
}) {
  return (
    <span
      className={cn(chipBase, STATUS_META[status].chip, className)}
      title={STATUS_META[status].description}
    >
      {STATUS_META[status].label}
    </span>
  )
}

/** People named by a record, as a plain comma-separated run of links. */
export function PeopleLinks({
  ids,
  onNavigate,
  className,
}: {
  ids: Array<string>
  onNavigate?: () => void
  className?: string
}) {
  const people = ids
    .map((id) => getPersonById(id))
    .filter((p) => p !== undefined)
  if (people.length === 0) return null
  return (
    <span className={className}>
      {people.map((p, i) => (
        <Fragment key={p.id}>
          {i > 0 && ", "}
          <Link
            to="/genealogy/people/$personId"
            params={{ personId: p.id }}
            onClick={onNavigate}
            className="rounded-sm text-foreground underline decoration-border underline-offset-4 outline-none hover:text-secondary hover:decoration-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {p.shortName ?? p.name}
          </Link>
        </Fragment>
      ))}
    </span>
  )
}
