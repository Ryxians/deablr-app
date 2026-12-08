import type { Person, Union, UnionType } from "@/lib/genealogy"
import {
  getChildLinksOf,
  getParentLinksOf,
  getPersonById,
  getSiblingsOf,
  getUnionsForPerson,
  isHalfSibling,
} from "@/lib/genealogy"

export interface RelativeEntry {
  person: Person
  /** Short qualifier, e.g. "m. 1964", "probable", "half". */
  note?: string
  /** True when the tie is not yet proven. */
  tentative?: boolean
}

export interface ImmediateFamily {
  parents: Array<RelativeEntry>
  partners: Array<RelativeEntry>
  siblings: Array<RelativeEntry>
  children: Array<RelativeEntry>
}

const UNION_TYPE_LABEL: Record<UnionType, string> = {
  marriage: "married",
  divorced: "divorced",
  separated: "separated",
  step: "step",
  engaged: "engaged",
}

/** Human label for a union bar, e.g. "m. 1964 · divorced". */
export function unionNote(union: Union): string {
  const label = union.label && union.label !== "m." ? union.label : undefined
  const type = UNION_TYPE_LABEL[union.type]
  if (!label) return type
  if (union.type === "divorced" && !/div|formerly/i.test(label)) {
    return `${label} · div.`
  }
  return label
}

/** Parents, partners, siblings and children of one person. */
export function getImmediateFamily(id: string): ImmediateFamily {
  const parents: Array<RelativeEntry> = []
  for (const link of getParentLinksOf(id)) {
    const person = getPersonById(link.parentId)
    if (!person) continue
    const tentative = link.confidence !== "proven"
    parents.push({
      person,
      tentative,
      note:
        link.note ??
        (link.confidence === "likely"
          ? "probable"
          : link.confidence === "unknown"
            ? "unproven"
            : undefined),
    })
  }

  const partners: Array<RelativeEntry> = []
  for (const union of getUnionsForPerson(id)) {
    const otherId =
      union.partnerIds[0] === id ? union.partnerIds[1] : union.partnerIds[0]
    const person = getPersonById(otherId)
    if (!person) continue
    partners.push({
      person,
      note: unionNote(union),
      tentative: union.confidence !== "proven",
    })
  }

  const siblings = getSiblingsOf(id).map((person) => ({
    person,
    note: isHalfSibling(id, person.id) ? "half" : undefined,
  }))

  const children: Array<RelativeEntry> = []
  for (const link of getChildLinksOf(id)) {
    const person = getPersonById(link.childId)
    if (!person || children.some((c) => c.person.id === person.id)) continue
    const tentative = link.confidence !== "proven"
    children.push({
      person,
      tentative,
      note: tentative ? (link.note ?? "probable") : undefined,
    })
  }

  return { parents, partners, siblings, children }
}
