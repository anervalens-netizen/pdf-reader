const fs = require('node:fs/promises')
const path = require('node:path')

// Linux Electron archives may carry writable executables and locale files.
// Apply the same mask to AppImage and deb staging, preserving executable bits.
module.exports = async function restrictLinuxFiles({ electronPlatformName, appOutDir }) {
  if (electronPlatformName !== 'linux') return
  async function visit(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name)
      if (entry.isSymbolicLink()) continue
      if (entry.isDirectory()) await visit(file)
      else if (!entry.isFile()) continue
      const { mode } = await fs.lstat(file)
      if (mode & 0o022) await fs.chmod(file, mode & 0o7755)
    }
  }
  await visit(appOutDir)
}
