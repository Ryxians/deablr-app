import { memo } from "react"
import { BranchDot } from "./badges"
import { likelyHatch } from "./branch-styles"
import type {
  BranchId,
  ConfidenceStatus,
  FamilyTreeLayout,
  LayoutNode,
  StrokeStyle,
} from "@/lib/genealogy"
import { cn } from "@/lib/utils"

export type BranchFilter = "all" | BranchId
export type StatusFilter = "all" | ConfidenceStatus

const DASH: Record<StrokeStyle, string | undefined> = {
  solid: undefined,
  dashed: "7 5",
  dotted: "1.5 5",
}

const LINE = "var(--input)"
const LINE_HI = "var(--secondary)"

/**
 * Everything inside the pan/zoom transform: generation bands, connectors,
 * union labels and person cards. Memoized so panning only restyles the
 * wrapper, not 100+ cards.
 */
export const TreeLayer = memo(function TreeLayerContent({
  layout,
  selectedId,
  lineage,
  branch,
  status,
  onNodeClick,
}: {
  layout: FamilyTreeLayout
  selectedId: string | null
  /** Selected person + ancestors + descendants + partners. */
  lineage: Set<string> | null
  branch: BranchFilter
  status: StatusFilter
  onNodeClick: (id: string) => void
}) {
  const matches = (node: LayoutNode) =>
    (branch === "all" || node.person.branch === branch) &&
    (status === "all" || node.person.status === status)
  const nodeById = new Map(layout.nodes.map((n) => [n.id, n]))
  const isMatch = (id: string) => {
    const node = nodeById.get(id)
    return node ? matches(node) : false
  }
  const filtering = branch !== "all" || status !== "all"

  const pcConnectors = layout.parentChildConnectors.map((c) => {
    const hi =
      lineage !== null &&
      lineage.has(c.childId) &&
      c.parentIds.some((p) => lineage.has(p))
    const dim =
      (lineage !== null && !hi) ||
      (lineage === null && filtering && !isMatch(c.childId))
    return { c, hi, dim }
  })
  const unionConnectors = layout.unionConnectors.map((u) => {
    const hi =
      lineage !== null && lineage.has(u.leftId) && lineage.has(u.rightId)
    const dim =
      (lineage !== null && !hi) ||
      (lineage === null &&
        filtering &&
        !isMatch(u.leftId) &&
        !isMatch(u.rightId))
    return { u, hi, dim }
  })

  return (
    <>
      {layout.generationBands.map((band) => (
        <div
          key={band.generation}
          aria-hidden
          className={cn(
            "absolute left-0 w-full border-t border-border/35",
            band.row % 2 === 1 && "bg-background/30"
          )}
          style={{ top: band.y, height: band.height }}
        />
      ))}

      <svg
        aria-hidden
        className="absolute top-0 left-0 overflow-visible"
        width={layout.canvasWidth}
        height={layout.canvasHeight}
      >
        {/* Draw highlighted lines last so they sit on top. */}
        {[false, true].map((layer) => (
          <g key={String(layer)}>
            {pcConnectors
              .filter(({ hi }) => hi === layer)
              .map(({ c, hi, dim }) => (
                <path
                  key={c.id}
                  d={c.path}
                  fill="none"
                  stroke={hi ? LINE_HI : LINE}
                  strokeWidth={hi ? 2.5 : 1.75}
                  strokeDasharray={DASH[c.stroke]}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={dim ? 0.28 : 1}
                  className="transition-opacity duration-300"
                />
              ))}
            {unionConnectors
              .filter(({ hi }) => hi === layer)
              .map(({ u, hi, dim }) => (
                <g
                  key={u.id}
                  opacity={dim ? 0.28 : 1}
                  className="transition-opacity duration-300"
                >
                  <path
                    d={u.path}
                    fill="none"
                    stroke={hi ? LINE_HI : "var(--foreground)"}
                    strokeOpacity={hi ? 1 : 0.75}
                    strokeWidth={3}
                    strokeDasharray={DASH[u.stroke]}
                    strokeLinecap="round"
                  />
                  {u.marker && (
                    <path
                      d={u.marker.path}
                      fill="none"
                      stroke="var(--destructive)"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                    />
                  )}
                </g>
              ))}
          </g>
        ))}
      </svg>

      {unionConnectors.map(({ u, dim }) =>
        u.label && u.label !== "m." ? (
          <span
            key={`label-${u.id}`}
            aria-hidden
            className={cn(
              "absolute -translate-x-1/2 rounded-full bg-well px-1.5 font-mono text-[10px] leading-[18px] font-semibold whitespace-nowrap ring-1 ring-border transition-opacity duration-300",
              u.marker ? "text-destructive" : "text-muted-foreground",
              dim && "opacity-30"
            )}
            style={{
              left: u.mid.x,
              top:
                u.mid.y +
                layout.metrics.cardHeight / 2 +
                layout.metrics.unionLabelOffset,
              height: layout.metrics.unionLabelHeight,
            }}
          >
            {u.label}
          </span>
        ) : null
      )}

      {layout.nodes.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          selected={node.id === selectedId}
          dim={
            (lineage !== null && !lineage.has(node.id)) ||
            (filtering && !matches(node))
          }
          onClick={onNodeClick}
        />
      ))}
    </>
  )
})

function TreeNode({
  node,
  selected,
  dim,
  onClick,
}: {
  node: LayoutNode
  selected: boolean
  dim: boolean
  onClick: (id: string) => void
}) {
  const { person } = node
  const focal = person.isFocal === true
  const portrait = person.portrait
  return (
    <button
      type="button"
      data-person-id={node.id}
      onClick={() => onClick(node.id)}
      aria-pressed={selected}
      aria-label={`${person.name}. ${person.relationToFocal}. ${node.subLabel}. ${person.status}.`}
      className={cn(
        "absolute flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-lg border bg-card px-3 text-left shadow-lift transition-[opacity,box-shadow,filter] duration-300 outline-none hover:brightness-110 focus-visible:ring-[3px] focus-visible:ring-ring/70",
        person.status === "unknown"
          ? "border-dashed border-input bg-well/85 shadow-none"
          : "border-border/80",
        focal &&
          "overflow-visible ring-2 ring-primary ring-offset-[3px] ring-offset-well",
        selected &&
          "ring-[3px] ring-secondary ring-offset-2 ring-offset-well hover:brightness-100",
        dim && "opacity-30 hover:opacity-80"
      )}
      style={{
        left: node.x,
        top: node.y,
        width: node.width,
        height: node.height,
      }}
    >
      {person.status === "likely" && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[inherit]",
            likelyHatch
          )}
        />
      )}
      {focal && (
        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2 font-mono text-[11px] leading-4 font-bold text-primary-foreground shadow-lift">
          you
        </span>
      )}
      {person.status !== "proven" && (
        <span
          aria-hidden
          className={cn(
            "absolute top-1.5 right-1.5 grid size-3.5 place-items-center rounded-full font-mono text-[9px] font-bold",
            person.status === "likely"
              ? "bg-sun text-[oklch(0.25_0.06_80)]"
              : "bg-muted text-foreground ring-1 ring-input"
          )}
        >
          {person.status === "likely" ? "~" : "?"}
        </span>
      )}
      {portrait && (
        <img
          src={portrait.src}
          alt=""
          width={48}
          height={48}
          decoding="async"
          draggable={false}
          className="relative size-12 shrink-0 rounded-md bg-well object-cover ring-1 ring-border/80"
        />
      )}
      <span className="relative flex min-w-0 flex-col">
        <span className="text-[13px] leading-tight font-semibold whitespace-nowrap text-foreground">
          {node.label}
        </span>
        <span className="mt-1 font-mono text-[11px] leading-tight whitespace-nowrap text-muted-foreground tabular-nums">
          {node.subLabel}
        </span>
        <span className="mt-1 flex min-w-0 items-center gap-1.5 font-mono text-[10px] leading-tight text-muted-foreground lowercase">
          <BranchDot branch={person.branch} className="size-2" />
          <span className="truncate">{person.relationToFocal}</span>
        </span>
      </span>
    </button>
  )
}

/** Compact key for colors, card styles and connector strokes. */
export function TreeLegend() {
  const branches: Array<[BranchId, string]> = [
    ["dean", "Dean"],
    ["green-kieff", "Green & Kieff"],
    ["murdough-kemp", "Murdough & Kemp"],
    ["maulucci-pelosi", "Maulucci & Pelosi"],
    ["cislo", "Cislo"],
    ["married-in", "By marriage"],
  ]
  const item =
    "inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[11px] text-muted-foreground"
  return (
    <div className="mt-3 space-y-2 px-1">
      <ul
        className="flex flex-wrap gap-x-4 gap-y-1.5"
        aria-label="Family lines"
      >
        {branches.map(([id, label]) => (
          <li key={id} className={item}>
            <BranchDot branch={id} />
            {label}
          </li>
        ))}
      </ul>
      <ul
        className="flex flex-wrap gap-x-4 gap-y-1.5"
        aria-label="Card and line styles"
      >
        <li className={item}>
          <span className="h-3 w-5 rounded-sm border border-border/80 bg-card" />
          Proven
        </li>
        <li className={item}>
          <span
            className={cn(
              "h-3 w-5 rounded-sm border border-border/80 bg-card",
              likelyHatch
            )}
          />
          Likely
        </li>
        <li className={item}>
          <span className="h-3 w-5 rounded-sm border border-dashed border-input bg-well" />
          Unknown
        </li>
        <li className={item}>
          <LegendLine stroke="var(--foreground)" width={3} />
          Marriage
        </li>
        <li className={item}>
          <svg width="24" height="12" aria-hidden>
            <path
              d="M 1 6 H 23"
              stroke="var(--foreground)"
              strokeOpacity={0.75}
              strokeWidth={3}
            />
            <path
              d="M 7 11 L 11 1 M 13 11 L 17 1"
              stroke="var(--destructive)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          </svg>
          Divorced
        </li>
        <li className={item}>
          <svg width="24" height="12" aria-hidden>
            <path
              d="M 1 6 H 23"
              stroke="var(--foreground)"
              strokeOpacity={0.75}
              strokeWidth={3}
            />
            <path
              d="M 10 11 L 14 1"
              stroke="var(--destructive)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          </svg>
          Separated
        </li>
        <li className={item}>
          <LegendLine stroke="var(--foreground)" width={3} dash={DASH.dotted} />
          Step
        </li>
        <li className={item}>
          <LegendLine stroke={LINE} width={2} dash={DASH.dashed} />
          Probable parent
        </li>
        <li className={item}>
          <LegendLine stroke={LINE_HI} width={2.5} />
          Selected lineage
        </li>
      </ul>
    </div>
  )
}

function LegendLine({
  stroke,
  width,
  dash,
}: {
  stroke: string
  width: number
  dash?: string
}) {
  return (
    <svg width="24" height="12" aria-hidden>
      <path
        d="M 2 6 H 22"
        stroke={stroke}
        strokeWidth={width}
        strokeDasharray={dash}
        strokeLinecap="round"
      />
    </svg>
  )
}
