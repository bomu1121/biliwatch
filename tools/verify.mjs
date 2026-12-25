import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const pluginDir = path.join(root, 'plugin')
const siteDir = path.join(root, 'site')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const manifest = JSON.parse(fs.readFileSync(path.join(pluginDir, 'plugin.json'), 'utf8'))

function fail(message) {
  console.error(`verify: ${message}`)
  process.exit(1)
}
function assert(condition, message) {
  if (!condition) fail(message)
}

assert(/^\d+\.\d+\.\d+$/.test(pkg.version), `package.json version must be x.y.z, got ${pkg.version}`)
assert(manifest.version === pkg.version, `plugin.json version ${manifest.version} must match package.json ${pkg.version}`)
assert(manifest.id === 'biliwatch.workbench', `unexpected plugin id: ${manifest.id}`)
assert(manifest.apiVersion === 2, 'plugin.json apiVersion must be 2')
assert(manifest.main === 'main.js', 'plugin.json main must be main.js')
assert(fs.existsSync(path.join(pluginDir, 'main.js')), 'plugin/main.js is missing')
assert(Array.isArray(manifest.panels) && manifest.panels.length === 1, 'plugin.json must declare one panel')
const panel = manifest.panels[0]
assert(panel.id === 'workbench', 'panel id must be workbench')
assert(panel.context === 'workbench', 'panel context must be workbench')
assert(panel.local === 'index.html', 'panel local must be index.html')
assert(panel.capabilities.includes('watch.read'), 'panel must declare watch.read')
assert(panel.capabilities.includes('watch.write'), 'panel must declare watch.write')
for (const permission of ['watch:read', 'watch:write', 'network:*.hdslb.com', 'storage:readwrite']) {
  assert(manifest.permissions.includes(permission), `manifest is missing permission ${permission}`)
}
assert(!manifest.homepage || /^https:\/\//.test(manifest.homepage), 'homepage must be https')
assert(fs.existsSync(path.join(siteDir, 'index.html')), 'site/index.html is missing; run npm run build first')

const html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8')
const assets = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1])
for (const asset of assets) {
  if (/^(?:https?:|data:|#)/.test(asset)) continue
  const relative = asset.replace(/^\.\//, '').split('?')[0]
  assert(!relative.startsWith('/'), `site/index.html contains an absolute asset path: ${asset}`)
  assert(fs.existsSync(path.join(siteDir, relative)), `site asset is missing: ${relative}`)
}
assert(!html.includes('./src/'), 'built index.html still points into src/')
assert(fs.existsSync(path.join(siteDir, 'assets', 'icon.svg')), 'manifest icon is missing from site/assets')

const bundle = fs.readFileSync(path.join(siteDir, 'app.js'), 'utf8')
for (const marker of ['pane:rpc', 'pane:ready', 'pane:painted', 'watch.read', 'watch.write', 'host:storage-get']) {
  assert(bundle.includes(marker), `built bundle must speak ${marker}`)
}
assert(!/\beval\s*\(|new Function\s*\(/.test(bundle), 'bundle must not contain dynamic code execution')

assert(fs.statSync(path.join(pluginDir, 'plugin.json')).size <= 64 * 1024, 'plugin.json exceeds 64 KiB')
assert(fs.statSync(path.join(pluginDir, 'main.js')).size <= 512 * 1024, 'plugin/main.js exceeds 512 KiB')
assert(fs.statSync(path.join(siteDir, 'app.js')).size <= 512 * 1024, 'site/app.js exceeds 512 KiB')

console.log(`Verified ${manifest.name} ${pkg.version}`)
console.log(`Panels: ${manifest.panels.length} · Permissions: ${manifest.permissions.join(', ')}`)
