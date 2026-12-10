import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react"
import { useState } from "react"
import { BranchTag, PeopleLinks } from "./badges"
import type { SnapshotAsset } from "@/lib/genealogy"
import { ONLINE_SOURCES } from "@/lib/genealogy"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface LightboxState {
  items: Array<SnapshotAsset>
  index: number
}

const KIND_LABEL: Record<SnapshotAsset["kind"], string> = {
  census: "Census",
  "marriage-index": "Marriage index",
  memorial: "Memorial",
  "birth-index": "Birth index",
  "death-index": "Death index",
  directory: "Directory",
  record: "Record",
  newspaper: "Newspaper",
  photo: "Family photo",
}

/**
 * Modal viewer for archival scans. Built on the native <dialog> so focus is
 * trapped and Escape closes it; clicking the backdrop closes it too.
 */
export function SnapshotLightbox({
  state,
  onChange,
  onClose,
}: {
  state: LightboxState
  onChange: (index: number) => void
  onClose: () => void
}) {
  const [zoomed, setZoomed] = useState(false)
  const { items, index } = state
  const snapshot = items[index]
  const count = items.length
  const sources = ONLINE_SOURCES.filter((s) =>
    (snapshot.sourceIds ?? []).includes(s.id)
  )

  function go(delta: number) {
    if (count < 2) return
    setZoomed(false)
    onChange((index + delta + count) % count)
  }

  return (
    <dialog
      ref={(el) => {
        if (el && !el.open) el.showModal()
      }}
      aria-labelledby="snapshot-lightbox-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1)
        else if (e.key === "ArrowRight") go(1)
      }}
      className="m-auto h-[min(94dvh,60rem)] max-h-none w-[min(96vw,72rem)] max-w-none overflow-hidden rounded-xl border border-border bg-background p-0 text-foreground shadow-frame-sm backdrop:bg-[oklch(0.16_0.05_266/0.82)] backdrop:backdrop-blur-[2px]"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <h2
              id="snapshot-lightbox-title"
              className="text-base leading-snug font-bold sm:text-lg"
            >
              {snapshot.title}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
              {KIND_LABEL[snapshot.kind]}
              {snapshot.year ? ` · ${snapshot.year}` : ""}
              {count > 1 ? ` · ${index + 1} of ${count}` : ""}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close viewer"
            autoFocus
          >
            <X />
          </Button>
        </header>

        <div className="relative min-h-0 flex-1 bg-well">
          <div
            className={cn(
              "absolute inset-0",
              zoomed ? "overflow-auto" : "flex items-center justify-center p-3"
            )}
          >
            <img
              src={snapshot.src}
              alt={snapshot.alt}
              className={cn(
                "rounded-sm",
                zoomed
                  ? "max-w-none"
                  : "max-h-full max-w-full object-contain shadow-lift"
              )}
            />
          </div>
          {count > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                onClick={() => go(-1)}
                aria-label="Previous snapshot"
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-background/90"
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => go(1)}
                aria-label="Next snapshot"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-background/90"
              >
                <ChevronRight />
              </Button>
            </>
          )}
        </div>

        <footer className="max-h-[38%] shrink-0 space-y-3 overflow-y-auto border-t border-border/70 px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={zoomed}
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-well/50 px-3 font-mono text-xs font-semibold text-muted-foreground outline-none hover:border-secondary/60 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:border-secondary aria-pressed:bg-secondary aria-pressed:text-secondary-foreground"
            >
              {zoomed ? (
                <Minimize2 className="size-3.5" />
              ) : (
                <Maximize2 className="size-3.5" />
              )}
              Actual size (1×)
            </button>
            <Button variant="outline" size="sm" asChild>
              <a href={snapshot.src} target="_blank" rel="noreferrer">
                <ExternalLink />
                Open image
              </a>
            </Button>
            {snapshot.originalUrl && (
              <Button variant="link" size="sm" asChild>
                <a href={snapshot.originalUrl} target="_blank" rel="noreferrer">
                  {snapshot.kind === "photo"
                    ? "View original post"
                    : "View original record"}
                  <ExternalLink />
                </a>
              </Button>
            )}
            <BranchTag
              branch={snapshot.branch}
              className="ml-auto font-mono text-xs text-muted-foreground"
            />
          </div>
          <p className="text-[15px] leading-relaxed text-foreground/95">
            {snapshot.caption}
          </p>
          {snapshot.credit && (
            <p className="font-mono text-xs text-muted-foreground">
              Photo: {snapshot.credit}
            </p>
          )}
          {sources.length > 0 && (
            <p className="font-mono text-xs text-muted-foreground">
              {snapshot.kind === "photo" ? "Source" : "Record"}:{" "}
              {sources.map((s, i) => (
                <span key={s.id}>
                  {i > 0 && " · "}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-secondary underline-offset-4 hover:underline"
                  >
                    {s.title}
                  </a>
                </span>
              ))}
            </p>
          )}
          {snapshot.personIds.length > 0 && (
            <p className="font-mono text-xs text-muted-foreground">
              People:{" "}
              <PeopleLinks ids={snapshot.personIds} onNavigate={onClose} />
            </p>
          )}
        </footer>
      </div>
    </dialog>
  )
}
