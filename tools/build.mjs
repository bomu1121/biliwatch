import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const site = path.join(root, 'site')

fs.rmSync(site, { recursive: true, force: true })
fs.mkdirSync(path.join(site, 'assets'), { recursive: true })

const html = fs
  .readFileSync(path.join(root, 'index.html'), 'utf8')
  .replaceAll('./src/styles/workbench-base.css', './workbench-base.css')
  .replaceAll('./src/app.css', './app.css')
  .replaceAll('./src/app.js', './app.js')
  .replaceAll('./src/assets/icon.svg', './assets/icon.svg')
fs.writeFileSync(path.join(site, 'index.html'), html)

fs.copyFileSync(path.join(root, 'src', 'app.css'), path.join(site, 'app.css'))
fs.copyFileSync(path.join(root, 'src', 'app.js'), path.join(site, 'app.js'))
fs.copyFileSync(
  path.join(root, 'src', 'styles', 'workbench-base.css'),
  path.join(site, 'workbench-base.css'),
)
fs.cpSync(path.join(root, 'src', 'assets'), path.join(site, 'assets'), { recursive: true })

console.log('Built site/ for biliwatch.workbench')
