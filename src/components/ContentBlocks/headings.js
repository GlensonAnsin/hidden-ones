const slugify = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function getHeadings(blocks) {
  const used = new Map()
  const headings = []
  blocks.forEach((block, blockIndex) => {
    if (block.type !== 'heading') return
    const base = slugify(block.text) || 'section'
    const count = used.get(base) ?? 0
    used.set(base, count + 1)
    headings.push({ id: count ? `${base}-${count + 1}` : base, label: block.text, blockIndex })
  })
  return headings
}
