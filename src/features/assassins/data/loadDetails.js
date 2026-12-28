import index from './details-index.json'

const files = import.meta.glob(['./details.js', './details-gen/*.js'])

export async function withDetails(entry) {
  const load = files[index[entry.slug]]
  const details = load && (await load()).default[entry.slug]
  if (!details) return { ...entry, compact: true }

  return {
    ...entry,
    born: details.born,
    died: details.died,
    affiliation: details.affiliation,
    rank: details.rank ?? entry.rank,
    biography: details.biography ?? entry.biography,
  }
}
