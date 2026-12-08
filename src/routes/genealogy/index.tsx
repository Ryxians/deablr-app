import { createFileRoute } from "@tanstack/react-router"
import { computeTreeStats } from "@/lib/genealogy"
import { FamilyTree } from "@/components/genealogy/family-tree"
import { GenealogyNav } from "@/components/genealogy/genealogy-nav"
import { PageHeader } from "@/components/page-header"

export const Route = createFileRoute("/genealogy/")({
  head: () => ({
    meta: [
      { title: "Genealogy · My Digital Abode" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: GenealogyPage,
})

const stats = computeTreeStats()
const summary = [
  `${stats.proven} proven`,
  `${stats.likely} likely`,
  `${stats.generations} generations`,
  `c. ${stats.earliestBirthYear ?? 1786}–2000s`,
].join(" · ")

function GenealogyPage() {
  return (
    <div>
      <PageHeader
        path="genealogy"
        title="Genealogy"
        description="The Dean, Kieff, Murdough, and Maulucci families, traced back through census pages, obituaries, and parish registers."
        className="sm:mb-4 sm:border-b-0 sm:pb-0"
      />
      <GenealogyNav />
      <p className="-mt-2 mb-4 font-mono text-xs text-muted-foreground tabular-nums sm:-mt-4">
        {summary}
      </p>

      <FamilyTree />
    </div>
  )
}
