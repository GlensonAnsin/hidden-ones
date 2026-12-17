export const paragraph = (text) => ({ type: 'paragraph', text })

export const heading = (text) => ({ type: 'heading', text })

export const list = (items, ordered = true) => ({
  type: 'list',
  ordered,
  items: items.map(([label, text]) => ({ label: `${label}: `, text })),
})

export const paragraphs = (...texts) => texts.map(paragraph)

export const plainList = (texts, ordered = true) => ({
  type: 'list',
  ordered,
  items: texts.map((text) => ({ text })),
})
