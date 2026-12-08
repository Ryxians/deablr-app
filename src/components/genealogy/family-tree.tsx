import { Expand, LocateFixed, Minus, Plus, Scan, Shrink } from "lucide-react"
import { useCallback, useMemo, useRef, useState } from "react"
import { BranchDot } from "./badges"
import { FILTER_BRANCHES, STATUSES, STATUS_META } from "./branch-styles"
import { GenerationList } from "./generation-list"
import { PersonInspector } from "./person-inspector"
import { PersonSearch } from "./person-search"
import { SnapshotLightbox } from "./snapshot-lightbox"
import { TreeLayer, TreeLegend } from "./tree-layer"
import type { BranchFilter, StatusFilter } from "./tree-layer"
import type { LightboxState } from "./snapshot-lightbox"
import type { FamilyTreeLayout } from "@/lib/genealogy"
import {
  FOCAL_PERSON_ID,
  PEOPLE,
  computeFamilyTreeLayout,
  getAncestorsOf,
  getDescendantsOf,
  getPartnersOf,
  getPersonById,
} from "@/lib/genealogy"
import { togglePill } from "@/components/video-editor/toggle-pill"
import { cn } from "@/lib/utils"

/**
 * Pan/zoom state. The transformed layer is anchored at the viewport's
 * center, so `x`/`y` are offsets from the center: this keeps the first
 * render identical on server and client without measuring anything.
 */
interface Transform {
  x: number
  y: number
  k: number
}

type View = "canvas" | "list"

const MIN_K = 0.1
const MAX_K = 2
const INITIAL_K = 0.9
/** Jared sits this far below center so ancestors fill the view above him. */
const FOCAL_OFFSET_Y = 140
const DRAG_THRESHOLD = 5
/** Width of the lg+ inspector overlay, incl. its inset. */
const INSPECTOR_SHIFT = 172

const pill = cn(togglePill, "shrink-0 whitespace-nowrap")

const clampK = (k: number) => Math.min(MAX_K, Math.max(MIN_K, k))

function focusOn(
  layout: FamilyTreeLayout,
  id: string,
  k: number,
  shiftX = 0
): Transform | null {
  const node = layout.nodes.find((n) => n.id === id)
  if (!node) return null
  const offsetY = id === FOCAL_PERSON_ID ? FOCAL_OFFSET_Y : 0
  return { k, x: shiftX - node.centerX * k, y: offsetY - node.centerY * k }
}

function zoomAround(t: Transform, k: number, px: number, py: number) {
  const next = clampK(k)
  const ratio = next / t.k
  return { k: next, x: px - (px - t.x) * ratio, y: py - (py - t.y) * ratio }
}

const CORE_COUNT = PEOPLE.filter((p) => p.isAncestralCore).length
const INITIAL_TRANSFORM = focusOn(
  computeFamilyTreeLayout({ includeExtended: false }),
  FOCAL_PERSON_ID,
  INITIAL_K
) ?? { x: 0, y: 0, k: INITIAL_K }

/** True when the inspector floats over the canvas (lg and up). */
function inspectorOverlays() {
  return window.matchMedia("(min-width: 64rem)").matches
}

export function FamilyTree() {
  const [view, setView] = useState<View>("canvas")
  const [includeExtended, setIncludeExtended] = useState(false)
  const [branch, setBranch] = useState<BranchFilter>("all")
  const [status, setStatus] = useState<StatusFilter>("all")
  const [listOrder, setListOrder] = useState<"oldest" | "newest">("oldest")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [transform, setTransform] = useState<Transform>(INITIAL_TRANSFORM)
  const [animating, setAnimating] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const layout = computeFamilyTreeLayout({ includeExtended })
  const selected = selectedId ? getPersonById(selectedId) : undefined

  const lineage = useMemo(() => {
    if (!selectedId) return null
    return new Set([
      selectedId,
      ...getAncestorsOf(selectedId).map((p) => p.id),
      ...getDescendantsOf(selectedId).map((p) => p.id),
      ...getPartnersOf(selectedId).map((p) => p.id),
    ])
  }, [selectedId])

  const counts = useMemo(() => {
    const byBranch = new Map<string, number>()
    const byStatus = new Map<string, number>()
    for (const n of layout.nodes) {
      byBranch.set(n.person.branch, (byBranch.get(n.person.branch) ?? 0) + 1)
      byStatus.set(n.person.status, (byStatus.get(n.person.status) ?? 0) + 1)
    }
    return { byBranch, byStatus }
  }, [layout])

  /* ---------------- viewport plumbing ---------------- */

  const viewportRef = useRef<HTMLDivElement | null>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const drag = useRef<{
    startX: number
    startY: number
    origin: Transform
    moved: boolean
  } | null>(null)
  const pinch = useRef<{
    dist: number
    midX: number
    midY: number
    origin: Transform
  } | null>(null)
  const suppressClick = useRef(false)

  /** Client coords → offset from the viewport center. */
  function fromCenter(clientX: number, clientY: number) {
    const rect = viewportRef.current?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0 }
    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    }
  }

  // Ctrl/Cmd + wheel (and trackpad pinch) zooms toward the pointer. Plain
  // wheel scrolls the page. Needs a non-passive native listener.
  const attachViewport = useCallback((el: HTMLDivElement | null) => {
    viewportRef.current = el
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const rect = el.getBoundingClientRect()
      const px = e.clientX - rect.left - rect.width / 2
      const py = e.clientY - rect.top - rect.height / 2
      const factor = Math.exp(-e.deltaY * 0.0025)
      setAnimating(false)
      setTransform((t) => zoomAround(t, t.k * factor, px, py))
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [])

  function animateTo(next: Transform | null) {
    if (!next) return
    setAnimating(true)
    setTransform(next)
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    suppressClick.current = false
    if (pointers.current.size === 1) {
      drag.current = {
        startX: e.clientX,
        startY: e.clientY,
        origin: transform,
        moved: false,
      }
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      const mid = fromCenter((a.x + b.x) / 2, (a.y + b.y) / 2)
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        midX: mid.x,
        midY: mid.y,
        origin: transform,
      }
      drag.current = null
      suppressClick.current = true
      setAnimating(false)
    }
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (pinch.current && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()]
      const p = pinch.current
      const mid = fromCenter((a.x + b.x) / 2, (a.y + b.y) / 2)
      const k = clampK((p.origin.k * Math.hypot(a.x - b.x, a.y - b.y)) / p.dist)
      // Keep the canvas point under the starting midpoint under the fingers.
      const cx = (p.midX - p.origin.x) / p.origin.k
      const cy = (p.midY - p.origin.y) / p.origin.k
      setTransform({ k, x: mid.x - cx * k, y: mid.y - cy * k })
      return
    }

    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
      d.moved = true
      setAnimating(false)
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    setTransform({ ...d.origin, x: d.origin.x + dx, y: d.origin.y + dy })
  }

  function onPointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId)
    if (drag.current?.moved) suppressClick.current = true
    if (pointers.current.size < 2) pinch.current = null
    if (pointers.current.size === 0) drag.current = null
  }

  function onViewportKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = 80
    const pan: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    }
    if (e.key in pan) {
      e.preventDefault()
      const [dx, dy] = pan[e.key]
      animateTo({ ...transform, x: transform.x + dx, y: transform.y + dy })
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault()
      zoomBy(1.25)
    } else if (e.key === "-" || e.key === "_") {
      e.preventDefault()
      zoomBy(0.8)
    } else if (e.key === "0") {
      e.preventDefault()
      fitAll()
    }
  }

  /* ---------------- actions ---------------- */

  function zoomBy(factor: number) {
    animateTo(zoomAround(transform, transform.k * factor, 0, 0))
  }

  function fitAll(target: FamilyTreeLayout = layout) {
    const rect = viewportRef.current?.getBoundingClientRect()
    const w = rect?.width ?? 900
    const h = rect?.height ?? 600
    const k = clampK(
      Math.min(w / target.canvasWidth, h / target.canvasHeight) * 0.96
    )
    animateTo({
      k,
      x: (-target.canvasWidth / 2) * k,
      y: (-target.canvasHeight / 2) * k,
    })
  }

  function centerOnFocal() {
    const k = Math.min(1.2, Math.max(0.6, transform.k))
    animateTo(focusOn(layout, FOCAL_PERSON_ID, k))
  }

  /**
   * Select a person, widening scope and clearing filters that would hide
   * them, and optionally pan the canvas to them.
   */
  function selectPerson(id: string, center = true) {
    const person = getPersonById(id)
    if (!person) return
    const nextExtended = includeExtended || !person.isAncestralCore
    if (nextExtended !== includeExtended) setIncludeExtended(nextExtended)
    if (branch !== "all" && person.branch !== branch) setBranch("all")
    if (status !== "all" && person.status !== status) setStatus("all")
    setSelectedId(id)
    if (center) {
      const target = computeFamilyTreeLayout({ includeExtended: nextExtended })
      const k = Math.min(1.2, Math.max(0.7, transform.k))
      const shift = inspectorOverlays() ? -INSPECTOR_SHIFT : 0
      const next = focusOn(target, id, k, shift)
      // The focal offset is for the landing view; a selection is centered.
      if (next && id === FOCAL_PERSON_ID) next.y -= FOCAL_OFFSET_Y
      animateTo(next)
    }
  }

  const onNodeClick = useCallback((id: string) => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    setSelectedId((prev) => (prev === id ? null : id))
  }, [])

  function changeScope(extended: boolean) {
    if (extended === includeExtended) return
    setIncludeExtended(extended)
    const target = computeFamilyTreeLayout({ includeExtended: extended })
    const keep =
      selectedId && target.nodes.some((n) => n.id === selectedId)
        ? selectedId
        : null
    if (!keep) setSelectedId(null)
    animateTo(focusOn(target, keep ?? FOCAL_PERSON_ID, transform.k))
  }

  function showInTree(id: string) {
    setView("canvas")
    selectPerson(id)
  }

  /* ---------------- render ---------------- */

  const t = transform
  const sectionLabel = "font-mono text-xs text-muted-foreground md:w-14"

  return (
    <div>
      <div className="space-y-3 rounded-xl border border-border/50 bg-card p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <PersonSearch onPick={showInTree} />
          <div role="group" aria-label="View" className="flex shrink-0 gap-1.5">
            {(
              [
                ["canvas", "Tree"],
                ["list", "List"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={view === value}
                onClick={() => setView(value)}
                className={cn(pill, "flex-1 sm:flex-none")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-y-3 border-t border-dashed border-border/80 pt-3">
          <FilterRow label="Scope" labelClass={sectionLabel}>
            <button
              type="button"
              aria-pressed={!includeExtended}
              onClick={() => changeScope(false)}
              className={pill}
            >
              Direct line <span className="opacity-75">{CORE_COUNT}</span>
            </button>
            <button
              type="button"
              aria-pressed={includeExtended}
              onClick={() => changeScope(true)}
              className={pill}
            >
              Everyone <span className="opacity-75">{PEOPLE.length}</span>
            </button>
          </FilterRow>
          <FilterRow label="Status" labelClass={sectionLabel}>
            <button
              type="button"
              aria-pressed={status === "all"}
              onClick={() => setStatus("all")}
              className={pill}
            >
              All
            </button>
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={status === s}
                onClick={() => setStatus(status === s ? "all" : s)}
                className={pill}
              >
                {STATUS_META[s].label}{" "}
                <span className="opacity-75">
                  {counts.byStatus.get(s) ?? 0}
                </span>
              </button>
            ))}
          </FilterRow>
          <FilterRow label="Branch" labelClass={sectionLabel}>
            <button
              type="button"
              aria-pressed={branch === "all"}
              onClick={() => setBranch("all")}
              className={pill}
            >
              All
            </button>
            {FILTER_BRANCHES.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={branch === b.id}
                onClick={() => setBranch(branch === b.id ? "all" : b.id)}
                className={cn(pill, "inline-flex items-center gap-1.5")}
              >
                <BranchDot branch={b.id} className="size-2" />
                {b.label}
                <span className="opacity-75">
                  {counts.byBranch.get(b.id) ?? 0}
                </span>
              </button>
            ))}
          </FilterRow>
        </div>
      </div>

      {view === "canvas" ? (
        <div className="mt-4">
          <div className="relative">
            <div
              ref={attachViewport}
              tabIndex={0}
              role="group"
              aria-roledescription="family tree canvas"
              aria-label="Family tree. Drag to pan, arrow keys to move, plus and minus to zoom."
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
              onKeyDown={onViewportKeyDown}
              className={cn(
                "relative cursor-grab touch-none overflow-hidden rounded-xl border border-border/60 bg-well outline-none select-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:cursor-grabbing",
                expanded
                  ? "h-[min(85dvh,60rem)]"
                  : "h-[460px] sm:h-[560px] lg:h-[640px]"
              )}
            >
              <div
                className={cn(
                  "absolute top-1/2 left-1/2 origin-top-left will-change-transform",
                  animating && "transition-transform duration-300 ease-out"
                )}
                style={{
                  width: layout.canvasWidth,
                  height: layout.canvasHeight,
                  transform: `translate(${t.x}px, ${t.y}px) scale(${t.k})`,
                }}
              >
                <TreeLayer
                  layout={layout}
                  selectedId={selectedId}
                  lineage={lineage}
                  branch={branch}
                  status={status}
                  onNodeClick={onNodeClick}
                />
              </div>

              {/* Generation labels pinned to the viewport edges, in the gap
                  above each card row so they never cover a name. */}
              {layout.generationBands.map((band) =>
                (band.cardY - band.y) * t.k < 22 ? null : (
                  <div
                    key={band.generation}
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute inset-x-2 flex items-center justify-between gap-2",
                      animating && "transition-[top] duration-300 ease-out"
                    )}
                    style={{
                      top: `calc(50% + ${t.y + band.y * t.k + 3}px)`,
                    }}
                  >
                    <span className="rounded-sm bg-well/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-secondary tabular-nums ring-1 ring-border/80">
                      G{band.generation} · {band.era.replace(/^born /, "")}
                    </span>
                    <span className="hidden rounded-sm bg-well/90 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground ring-1 ring-border/80 sm:inline">
                      {band.relationship}
                    </span>
                  </div>
                )
              )}

              <div
                className="absolute top-2 right-2 z-10 flex items-center gap-1 rounded-lg border border-border/70 bg-background/95 p-1 shadow-lift"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <ToolButton label="Zoom out" onClick={() => zoomBy(0.8)}>
                  <Minus />
                </ToolButton>
                <span
                  className="w-11 text-center font-mono text-[11px] font-semibold tabular-nums"
                  aria-live="polite"
                >
                  {Math.round(t.k * 100)}%
                </span>
                <ToolButton label="Zoom in" onClick={() => zoomBy(1.25)}>
                  <Plus />
                </ToolButton>
                <span aria-hidden className="mx-0.5 h-5 w-px bg-border" />
                <ToolButton label="Fit all" onClick={() => fitAll()}>
                  <Scan />
                </ToolButton>
                <ToolButton label="Center on Jared" onClick={centerOnFocal}>
                  <LocateFixed />
                </ToolButton>
                <ToolButton
                  label={expanded ? "Shrink canvas" : "Expand canvas"}
                  onClick={() => setExpanded((v) => !v)}
                  pressed={expanded}
                >
                  {expanded ? <Shrink /> : <Expand />}
                </ToolButton>
              </div>

              <p
                className={cn(
                  "pointer-events-none absolute bottom-2 left-2 hidden rounded-sm bg-well/90 px-2 py-1 font-mono text-[10px] text-muted-foreground ring-1 ring-border/70 sm:block",
                  selected && "sm:hidden lg:block"
                )}
              >
                Drag to pan · Ctrl/⌘ + scroll to zoom · click a card for details
              </p>

              {selected && (
                <a
                  href="#person-inspector"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute inset-x-2 bottom-2 z-10 flex items-center justify-between gap-2 rounded-lg border border-secondary/60 bg-background/95 px-3 py-2 shadow-lift outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 lg:hidden"
                >
                  <span className="min-w-0 truncate text-sm font-semibold">
                    {selected.shortName ?? selected.name}
                  </span>
                  <span className="shrink-0 font-mono text-xs font-semibold text-secondary">
                    Details ↓
                  </span>
                </a>
              )}
            </div>

            {selected && (
              <PersonInspector
                key={selected.id}
                person={selected}
                onSelect={(id) => selectPerson(id)}
                onClose={() => setSelectedId(null)}
                onOpenSnapshot={(items, index) => setLightbox({ items, index })}
                className="mt-3 scroll-mt-4 lg:absolute lg:top-14 lg:right-3 lg:bottom-3 lg:z-20 lg:mt-0 lg:w-80"
              />
            )}
          </div>
          <TreeLegend />
        </div>
      ) : (
        <div className="mt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-muted-foreground">
              {includeExtended ? "Everyone" : "Direct line"}, by generation
            </p>
            <div role="group" aria-label="Order" className="flex gap-1.5">
              <button
                type="button"
                aria-pressed={listOrder === "oldest"}
                onClick={() => setListOrder("oldest")}
                className={pill}
              >
                Oldest first
              </button>
              <button
                type="button"
                aria-pressed={listOrder === "newest"}
                onClick={() => setListOrder("newest")}
                className={pill}
              >
                Newest first
              </button>
            </div>
          </div>
          <GenerationList
            layout={layout}
            branch={branch}
            status={status}
            order={listOrder}
            onShowInTree={showInTree}
          />
        </div>
      )}

      {lightbox && (
        <SnapshotLightbox
          state={lightbox}
          onChange={(index) => setLightbox({ ...lightbox, index })}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  )
}

function FilterRow({
  label,
  labelClass,
  className,
  children,
}: {
  label: string
  labelClass: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex min-w-0 flex-col gap-1.5 md:flex-row md:items-center md:gap-3",
        className
      )}
    >
      <span aria-hidden className={labelClass}>
        {label}
      </span>
      <div className="-mx-1 flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
        {children}
      </div>
    </div>
  )
}

function ToolButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string
  onClick: () => void
  pressed?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={onClick}
      className="grid size-9 cursor-pointer place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-pressed:bg-secondary/20 aria-pressed:text-secondary md:size-8 [&_svg]:size-4"
    >
      {children}
    </button>
  )
}
