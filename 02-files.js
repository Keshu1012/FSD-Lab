const fs = require('node:fs/promises')
const path = require('node:path')
async function demo() {
  const dir = await fs.mkdtemp(path.join(require('node:os').tmpdir(), 'fsd-'))
  const file = path.join(dir, 'notes.txt')
  await fs.writeFile(file, 'Node')
  console.log(await fs.readFile(file, 'utf8'))
  await fs.appendFile(file, ' and Express')
  console.log(await fs.readFile(file, 'utf8'))
  await fs.unlink(file)
  console.log('After deletion:', await fs.readdir(dir))
  await fs.rmdir(dir)
}
demo()
