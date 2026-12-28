// Records which data file holds each biography, so a profile page downloads only that file.
import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

const dataDir = 'src/features/assassins/data'
const parts = fs.readdirSync(path.join(dataDir, 'details-gen')).filter((file) => file.endsWith('.js')).sort()
const index = {}

// details.js goes last so its entries win over the generated ones.
for (const file of [...parts.map((part) => `details-gen/${part}`), 'details.js']) {
  const { default: entries } = await import(pathToFileURL(path.resolve(dataDir, file)).href)
  for (const slug of Object.keys(entries)) index[slug] = `./${file}`
}

fs.writeFileSync(path.join(dataDir, 'details-index.json'), JSON.stringify(index, null, 1) + '\n')
