import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const NAME = 'Lead-Extractor-Setup.exe'

// Read once while the page is built, so the size and checksum always match the file being offered.
const folder = join(process.cwd(), 'public', 'download')
const file = readFileSync(join(folder, NAME))

export const installer = {
  name: NAME,
  version: String(JSON.parse(readFileSync(join(folder, 'version.json'), 'utf8')).version),
  href: `/download/${NAME}`,
  size: `${Math.round(file.length / 1_048_576)} MB`,
  sha256: createHash('sha256').update(file).digest('hex'),
}
