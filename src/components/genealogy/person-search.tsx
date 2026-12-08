import { Search } from "lucide-react"
import { useId, useState } from "react"
import { BranchDot } from "./badges"
import { lifespanLabel, searchPeople } from "@/lib/genealogy"
import { cn } from "@/lib/utils"

/**
 * Quick-jump combobox: type a name, alias, place or relationship, then pick
 * a person with the mouse or arrow keys + Enter.
 */
export function PersonSearch({ onPick }: { onPick: (id: string) => void }) {
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listId = useId()
  const results = searchPeople(query, { limit: 8 })
  const showList = open && query.trim().length > 0

  function pick(id: string) {
    onPick(id)
    setQuery("")
    setOpen(false)
    setActive(0)
  }

  return (
    <div className="relative min-w-0 flex-1">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Jump to a person
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-secondary"
      />
      <input
        id={`${listId}-input`}
        type="search"
        role="combobox"
        autoComplete="off"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          showList && results[active] ? `${listId}-${active}` : undefined
        }
        placeholder="Jump to a person, place or relation…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setActive(0)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && results.length) {
            e.preventDefault()
            setOpen(true)
            setActive((a) => (a + 1) % results.length)
          } else if (e.key === "ArrowUp" && results.length) {
            e.preventDefault()
            setActive((a) => (a - 1 + results.length) % results.length)
          } else if (e.key === "Enter" && showList && results[active]) {
            e.preventDefault()
            pick(results[active].id)
          } else if (e.key === "Escape") {
            setOpen(false)
          }
        }}
        className="h-11 w-full rounded-lg border border-input bg-well/70 pr-3 pl-9 text-[15px] text-foreground outline-none placeholder:text-muted-foreground/80 focus-visible:border-secondary focus-visible:ring-[3px] focus-visible:ring-ring/40 md:h-10"
      />
      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Matching people"
          className="absolute inset-x-0 top-full z-30 mt-1.5 max-h-80 overflow-y-auto rounded-lg border border-border bg-popover p-1 shadow-frame-sm"
        >
          {results.length === 0 ? (
            <li className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
              No one matches “{query.trim()}”.
            </li>
          ) : (
            results.map((p, i) => (
              <li
                key={p.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                // Keep focus in the input so blur doesn't close the list first.
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(p.id)}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2",
                  i === active &&
                    "bg-secondary/15 ring-1 ring-secondary/50 ring-inset"
                )}
              >
                <BranchDot branch={p.branch} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {p.name}
                  </span>
                  <span className="block truncate font-mono text-[11px] text-muted-foreground">
                    {p.relationToFocal} · {lifespanLabel(p)}
                  </span>
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
