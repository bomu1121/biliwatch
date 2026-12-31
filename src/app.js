const ICONS = {
  listVideo:
    '<path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/><path d="m16 12 5 3-5 3v-6Z"/>',
  inbox:
    '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  folder:
    '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  folderOpen:
    '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  ellipsis:
    '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  sparkles:
    '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  download:
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  upload:
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  refresh:
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  cloud:
    '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  cloudOff:
    '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  trash:
    '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
  pencil:
    '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  circleCheck: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  circleAlert:
    '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  externalLink:
    '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  folderPlus:
    '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
}

const SORT_OPTIONS = new Set(['manual', 'added', 'opened', 'title', 'duration', 'author'])
const STORAGE_SORT = 'ui.sort.v1'
const STORAGE_FOLDER = 'ui.folder.v1'
const inIframe = window.parent !== window
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function svgIcon(name, size = 16) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', String(size))
  svg.setAttribute('height', String(size))
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '2')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = ICONS[name] || ''
  return svg
}

function setIcon(host, name, size = 16) {
  if (!host) return null
  const icon = svgIcon(name, size)
  host.replaceChildren(icon)
  return icon
}

function setActionButton(button, iconName, label, size = 15) {
  if (!button) return
  button.replaceChildren(svgIcon(iconName, size), el('span', { text: label }))
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue
    if (key === 'class') node.className = String(value)
    else if (key === 'text') node.textContent = String(value)
    else if (key === 'dataset') {
      for (const [dataKey, dataValue] of Object.entries(value)) {
        if (dataValue !== undefined && dataValue !== null) node.dataset[dataKey] = String(dataValue)
      }
    } else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value)
    } else if (value === true) node.setAttribute(key, '')
    else node.setAttribute(key, String(value))
  }
  for (const child of children.flat()) {
    if (child === undefined || child === null || child === false) continue
    node.append(child instanceof Node ? child : document.createTextNode(String(child)))
  }
  return node
}

const refs = {
  newFolderBtn: document.getElementById('newFolderBtn'),
  folderNav: document.getElementById('folderNav'),
  title: document.querySelector('.bw-commandbar .wf-commandbar-title'),
  countMeta: document.getElementById('countMeta'),
  searchIcon: document.getElementById('searchIcon'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  autoBtn: document.getElementById('autoBtn'),
  chromeBtn: document.getElementById('chromeBtn'),
  chromeIcon: document.getElementById('chromeIcon'),
  importBtn: document.getElementById('importBtn'),
  importIcon: document.getElementById('importIcon'),
  syncBtn: document.getElementById('syncBtn'),
  syncIcon: document.getElementById('syncIcon'),
  syncLabel: document.getElementById('syncLabel'),
  syncFoot: document.getElementById('syncFoot'),
  syncFootText: document.getElementById('syncFootText'),
  progress: document.getElementById('progress'),
  progressText: document.getElementById('progressText'),
  content: document.getElementById('content'),
  grid: document.getElementById('grid'),
  empty: document.getElementById('empty'),
  emptyTitle: document.getElementById('emptyTitle'),
  emptyDesc: document.getElementById('emptyDesc'),
  emptyChromeBtn: document.getElementById('emptyChromeBtn'),
  emptyImportBtn: document.getElementById('emptyImportBtn'),
  popoverRoot: document.getElementById('popoverRoot'),
  overlayRoot: document.getElementById('overlayRoot'),
  menuRoot: document.getElementById('menuRoot'),
  toastRoot: document.getElementById('toastRoot'),
}

const fixture = {
  folders: [
    { id: 'ai', name: 'AI · 编程', sortOrder: 2, createdAt: 1, updatedAt: 1, videoCount: 2 },
    { id: 'game', name: '游戏', sortOrder: 0, createdAt: 1, updatedAt: 1, videoCount: 2 },
    { id: 'life', name: '生活 · 美食', sortOrder: 5, createdAt: 1, updatedAt: 1, videoCount: 1 },
  ],
  videos: [
    {
      key: 'BV1FoS4zXE2p',
      bvid: 'BV1FoS4zXE2p',
      url: 'https://www.bilibili.com/video/BV1FoS4zXE2p',
      title: '0.2万字解析白银之城史上最大案件！《安徒生之谜》！',
      cover: 'https://i1.hdslb.com/bfs/archive/0d044a8c329dc411f0a9f25dabb3ff92ab462899.jpg@480w_270h_1c.webp',
      author: 'Tadasuto',
      duration: 505,
      views: 26033,
      folderId: 'game',
      watched: false,
      sortOrder: 0,
      addedAt: 10,
      lastOpenedAt: 0,
    },
    {
      key: 'BV18XUQzBEk8',
      bvid: 'BV18XUQzBEk8',
      url: 'https://www.bilibili.com/video/BV18XUQzBEk8',
      title: '美国ai工业革命，电力系统先被雪下崩了？',
      cover: 'https://i0.hdslb.com/bfs/archive/2f1b1f6e6a1f.png',
      author: '小丑朱迪',
      duration: 446,
      views: 120300,
      folderId: 'ai',
      watched: false,
      sortOrder: 1,
      addedAt: 9,
      lastOpenedAt: 0,
    },
    {
      key: 'BV1M8CmzgEPQ',
      bvid: 'BV1M8CmzgEPQ',
      url: 'https://www.bilibili.com/video/BV1M8CmzgEPQ',
      title: '【蓝色星原】厄什栗攻略！火队T0大C 开荒战神灰姑娘 养成/配队/技能详解',
      cover: '',
      author: '叫我棉被',
      duration: 984,
      views: 68200,
      folderId: 'game',
      watched: false,
      sortOrder: 2,
      addedAt: 8,
      lastOpenedAt: 0,
    },
    {
      key: 'BV13RSNzyE3G',
      bvid: 'BV13RSNzyE3G',
      url: 'https://www.bilibili.com/video/BV13RSNzyE3G',
      title: '看完OpenAI刚刚公布的新模型，我对2027年的想象彻底保守了',
      cover: '',
      author: '朋克周',
      duration: 375,
      views: 90200,
      folderId: 'ai',
      watched: true,
      sortOrder: 3,
      addedAt: 7,
      lastOpenedAt: 0,
    },
    {
      key: 'BV1A9quBZE8d',
      bvid: 'BV1A9quBZE8d',
      url: 'https://www.bilibili.com/video/BV1A9quBZE8d',
      title: '生活化减脂！吃得干净真的会瘦！！！',
      cover: '',
      author: '阿力的减脂日志',
      duration: 156,
      views: 34100,
      folderId: 'life',
      watched: false,
      sortOrder: 4,
      addedAt: 6,
      lastOpenedAt: 0,
    },
  ],
}

let state = { videos: [], folders: [] }
let syncState = {
  configured: false,
  autoEnabled: false,
  autoMinutes: 1,
  lastSyncAt: 0,
  lastError: '',
  running: false,
}
const ui = {
  selectedFolder: 'all',
  sort: 'manual',
  search: '',
  loading: true,
  busy: '',
  painted: false,
  hydrated: false,
  active: true,
  loadError: '',
  editingFolder: '',
  folderDraft: '',
  drag: null,
  drop: null,
  popover: '',
  dialogClose: null,
}

let rpcSeq = 0
let storageSeq = 0
let progressTimer = 0
const pendingRpc = new Map()
const pendingStorage = new Map()
const opening = new Set()
let activeDragCard = null

function postToHost(type, payload = {}) {
  if (!inIframe) return
  window.parent.postMessage({ type, ...payload }, '*')
}

function rpcCall(capability, method, params = {}) {
  if (!inIframe) return Promise.reject(new Error('此操作需要在文溯宿主中运行'))
  return new Promise((resolve, reject) => {
    const id = `bw-${Date.now().toString(36)}-${++rpcSeq}`
    const timer = window.setTimeout(() => {
      pendingRpc.delete(id)
      reject(new Error('操作超时，请稍后重试'))
    }, 125_000)
    pendingRpc.set(id, { resolve, reject, timer })
    postToHost('pane:rpc', { id, capability, method, params })
  })
}

function storageGet(key) {
  if (!inIframe) {
    try {
      return Promise.resolve(window.localStorage.getItem(key))
    } catch {
      return Promise.resolve(null)
    }
  }
  return new Promise((resolve) => {
    const id = `bw-store-${++storageSeq}`
    const timer = window.setTimeout(() => {
      pendingStorage.delete(id)
      resolve(null)
    }, 3000)
    pendingStorage.set(id, { resolve, timer })
    postToHost('host:storage-get', { id, key })
  })
}

function storageSet(key, value) {
  if (!inIframe) {
    try {
      window.localStorage.setItem(key, value)
    } catch {
      // UI preference persistence is best-effort.
    }
    return
  }
  const id = `bw-store-${++storageSeq}`
  postToHost('host:storage-set', { id, key, value })
}

function applyTheme(message) {
  if (message.mode === 'dark' || message.mode === 'light') {
    document.documentElement.dataset.mode = message.mode
  }
  const tokens = message.tokens && typeof message.tokens === 'object' ? message.tokens : {}
  for (const [name, value] of Object.entries(tokens)) {
    if (typeof value === 'string' && name.startsWith('--')) {
      document.documentElement.style.setProperty(name, value)
    }
  }
  if (tokens['--shell-canvas']) {
    document.body.style.background = tokens['--shell-canvas']
  }
}

window.addEventListener('message', (event) => {
  const data = event.data
  if (!data || typeof data !== 'object' || typeof data.type !== 'string') return
  if (data.type === 'pane:theme') {
    applyTheme(data)
    return
  }
  if (data.type === 'pane:active') {
    ui.active = data.active !== false
    if (ui.active && !ui.loading) void refreshFromHost(true)
    return
  }
  if (data.type === 'pane:rpc-result') {
    const item = pendingRpc.get(data.id)
    if (!item) return
    window.clearTimeout(item.timer)
    pendingRpc.delete(data.id)
    if (data.ok) item.resolve(data.result)
    else item.reject(new Error(String(data.error || '宿主调用失败')))
    return
  }
  if (data.type === 'host:storage-result') {
    const item = pendingStorage.get(data.id)
    if (!item) return
    window.clearTimeout(item.timer)
    pendingStorage.delete(data.id)
    item.resolve(data.ok ? data.value : null)
  }
})

function iconButton(name, label, onClick, size = 16) {
  const button = el('button', {
    class: 'wf-icon-btn',
    type: 'button',
    'aria-label': label,
    title: label,
  })
  button.append(svgIcon(name, size))
  button.addEventListener('click', onClick)
  return button
}

function formatDuration(seconds) {
  const total = Math.max(0, Math.round(Number(seconds) || 0))
  if (!total) return ''
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = total % 60
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`
}

function formatViews(views) {
  const value = Number(views) || 0
  if (value >= 100_000_000) return `${(value / 100_000_000).toFixed(1)}亿`
  if (value >= 10_000) return `${(value / 10_000).toFixed(value >= 100_000 ? 0 : 1)}万`
  return String(value)
}

function formatRelative(ms) {
  const value = Number(ms) || 0
  if (!value) return '尚未同步'
  const diff = Date.now() - value
  if (diff < 60_000) return '刚刚'
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小时前`
  if (diff < 7 * 86_400_000) return `${Math.floor(diff / 86_400_000)} 天前`
  const date = new Date(value)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function formatDateTime(ms) {
  const value = Number(ms) || 0
  if (!value) return '尚未同步'
  return new Date(value).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function extractBvids(text) {
  const seen = new Set()
  const out = []
  const matches = String(text || '').match(/BV[0-9A-Za-z]{10}/gi) || []
  for (const raw of matches) {
    const bvid = `BV${raw.slice(2)}`
    const key = bvid.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      out.push(bvid)
    }
  }
  return out
}

function toast(message, duration = 3200) {
  const node = el('div', { class: 'bw-toast', text: message })
  refs.toastRoot.append(node)
  window.setTimeout(() => {
    node.style.opacity = '0'
    node.style.transform = 'translateY(4px)'
    window.setTimeout(() => node.remove(), 160)
  }, duration)
}

function errorText(cause) {
  return cause instanceof Error ? cause.message : String(cause || '操作失败')
}

function isBusy(kind) {
  return kind ? ui.busy === kind : Boolean(ui.busy)
}

function setBusy(kind, message = '', immediate = true) {
  ui.busy = kind
  if (message) showProgress(message, immediate)
  else hideProgress()
  renderHeaderActions()
  renderSidebar()
  renderSyncPill()
  refreshSyncPopover()
}

function showProgress(message, immediate = false) {
  window.clearTimeout(progressTimer)
  refs.progressText.textContent = message
  if (immediate) {
    refs.progress.hidden = false
    return
  }
  progressTimer = window.setTimeout(() => {
    if (ui.loading || ui.busy) refs.progress.hidden = false
  }, 250)
}

function hideProgress() {
  window.clearTimeout(progressTimer)
  refs.progress.hidden = true
}

function selectedFolderName() {
  if (ui.selectedFolder === 'all') return '全部视频'
  if (ui.selectedFolder === 'unfiled') return '未分类'
  return state.folders.find((folder) => folder.id === ui.selectedFolder)?.name || '全部视频'
}

function visibleVideos() {
  let list = state.videos.slice()
  if (ui.selectedFolder === 'unfiled') {
    list = list.filter((video) => !video.folderId)
  } else if (ui.selectedFolder !== 'all') {
    list = list.filter((video) => video.folderId === ui.selectedFolder)
  }
  const query = ui.search.trim().toLowerCase()
  if (query) {
    const tokens = query.split(/\s+/).filter(Boolean)
    list = list.filter((video) => {
      const haystack = `${video.title} ${video.author} ${video.bvid}`.toLowerCase()
      return tokens.every((token) => haystack.includes(token))
    })
  }
  const sort = ui.sort
  if (sort === 'manual') {
    list.sort(
      (a, b) =>
        (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) ||
        (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0) ||
        String(a.key).localeCompare(String(b.key)),
    )
  } else if (sort === 'added') {
    list.sort((a, b) => (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0))
  } else if (sort === 'opened') {
    list.sort(
      (a, b) =>
        (Number(b.lastOpenedAt) || 0) - (Number(a.lastOpenedAt) || 0) ||
        (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0),
    )
  } else if (sort === 'title') {
    list.sort((a, b) => String(a.title).localeCompare(String(b.title), 'zh-CN'))
  } else if (sort === 'duration') {
    list.sort((a, b) => (Number(b.duration) || 0) - (Number(a.duration) || 0))
  } else if (sort === 'author') {
    list.sort(
      (a, b) =>
        String(a.author || '').localeCompare(String(b.author || ''), 'zh-CN') ||
        String(a.title).localeCompare(String(b.title), 'zh-CN'),
    )
  }
  return list
}

function canReorder() {
  return ui.sort === 'manual' && !ui.search.trim() && !ui.busy
}

function folderExists(id) {
  return id === 'all' || id === 'unfiled' || state.folders.some((folder) => folder.id === id)
}

function applyState(next) {
  if (!next || typeof next !== 'object') return
  state = {
    videos: Array.isArray(next.videos) ? next.videos : [],
    folders: Array.isArray(next.folders) ? next.folders : [],
  }
  if (!folderExists(ui.selectedFolder)) ui.selectedFolder = 'all'
  if (
    ui.editingFolder &&
    ui.editingFolder !== 'new' &&
    !state.folders.some((folder) => folder.id === ui.editingFolder)
  ) {
    ui.editingFolder = ''
    ui.folderDraft = ''
  }
  closeMenus()
  renderAll()
}

function renderAll() {
  renderSidebar()
  renderHeaderMeta()
  renderHeaderActions()
  renderGrid()
  renderEmpty()
  renderSyncPill()
}

function renderSidebar() {
  const fragment = document.createDocumentFragment()
  const total = state.videos.length
  const unfiled = state.videos.filter((video) => !video.folderId).length
  const addBaseRow = (id, label, iconName, count) => {
    fragment.append(createFolderRow({ id, label, iconName, count, deletable: false }))
  }
  addBaseRow('all', '全部视频', 'listVideo', total)
  addBaseRow('unfiled', '未分类', 'inbox', unfiled)
  if (ui.editingFolder === 'new') {
    fragment.append(createFolderEditRow())
  }
  for (const folder of state.folders) {
    if (ui.editingFolder === folder.id) {
      fragment.append(createFolderEditRow())
      continue
    }
    fragment.append(
      createFolderRow({
        id: folder.id,
        label: folder.name,
        iconName: 'folder',
        count: Number(folder.videoCount) || state.videos.filter((video) => video.folderId === folder.id).length,
        deletable: true,
      }),
    )
  }
  refs.folderNav.replaceChildren(fragment)
  const editInput = refs.folderNav.querySelector('.bw-folder-edit')
  if (editInput) {
    editInput.focus()
    if (ui.editingFolder !== 'new') editInput.select()
  }
}

function createFolderEditRow() {
  const input = el('input', {
    class: 'wf-input bw-folder-edit',
    type: 'text',
    value: ui.folderDraft,
    maxlength: 40,
    placeholder: '收藏夹名称',
    'aria-label': '收藏夹名称',
    autocomplete: 'off',
  })
  input.value = ui.folderDraft
  input.addEventListener('input', () => {
    ui.folderDraft = input.value
  })
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      void commitFolderEdit()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      cancelFolderEdit()
    }
  })
  input.addEventListener('blur', () => {
    window.setTimeout(() => {
      if (ui.editingFolder && !refs.folderNav.contains(document.activeElement)) cancelFolderEdit()
    }, 0)
  })
  return input
}

function createFolderRow({ id, label, iconName, count, deletable }) {
  const selected = ui.selectedFolder === id
  const row = el('div', {
    class: `wf-sidebar-row bw-folder-row${selected ? ' is-active' : ''}`,
    role: 'button',
    tabindex: '0',
    dataset: { folder: id },
    'aria-current': selected ? 'page' : undefined,
    title: label,
  })
  row.append(el('span', { class: 'bw-folder-icon' }, svgIcon(iconName, 15)))
  row.append(el('span', { class: 'bw-folder-name', text: label }))
  row.append(el('span', { class: 'wf-sidebar-count bw-folder-count', text: String(count) }))
  if (deletable) {
    const more = el('button', {
      class: 'bw-folder-more',
      type: 'button',
      'aria-label': `管理收藏夹 ${label}`,
      title: '重命名或删除',
    })
    more.append(svgIcon('ellipsis', 15))
    more.addEventListener('click', (event) => {
      event.stopPropagation()
      openFolderMenu(id, more.getBoundingClientRect())
    })
    row.append(more)
  } else {
    row.append(el('span', { class: 'bw-folder-action-spacer', 'aria-hidden': 'true' }))
  }
  row.addEventListener('click', () => selectFolder(id))
  row.addEventListener('keydown', (event) => {
    if (event.target !== row) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectFolder(id)
    }
  })
  row.addEventListener('dragover', (event) => {
    if (!ui.drag) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (!row.classList.contains('is-drop-target')) {
      clearFolderDropTargets()
      row.classList.add('is-drop-target')
    }
  })
  row.addEventListener('dragleave', () => row.classList.remove('is-drop-target'))
  row.addEventListener('drop', (event) => {
    if (!ui.drag) return
    event.preventDefault()
    event.stopPropagation()
    const key = ui.drag.key
    clearDragState()
    const targetFolder = id === 'unfiled' ? '' : id === 'all' ? null : id
    if (targetFolder !== null) void moveVideosToFolder([key], targetFolder)
  })
  return row
}

function selectFolder(id) {
  if (!folderExists(id)) return
  if (ui.editingFolder) cancelFolderEdit()
  ui.selectedFolder = id
  storageSet(STORAGE_FOLDER, id)
  closeMenus()
  renderAll()
  refs.content.scrollTop = 0
}

function startNewFolder() {
  if (ui.busy) return
  ui.editingFolder = 'new'
  ui.folderDraft = ''
  renderSidebar()
}

function startRenameFolder(id) {
  const folder = state.folders.find((item) => item.id === id)
  if (!folder || ui.busy) return
  closeMenus()
  ui.editingFolder = id
  ui.folderDraft = folder.name
  renderSidebar()
}

function cancelFolderEdit() {
  if (!ui.editingFolder) return
  ui.editingFolder = ''
  ui.folderDraft = ''
  renderSidebar()
}

async function commitFolderEdit() {
  const name = ui.folderDraft.trim()
  const editing = ui.editingFolder
  if (!editing) return
  if (!name) {
    cancelFolderEdit()
    return
  }
  if (editing !== 'new') {
    const current = state.folders.find((folder) => folder.id === editing)
    if (current && current.name === name) {
      cancelFolderEdit()
      return
    }
  }
  try {
    if (editing === 'new') {
      const result = await rpcCall('watch.write', 'createFolder', { name })
      ui.editingFolder = ''
      ui.folderDraft = ''
      if (result.folderId) {
        ui.selectedFolder = result.folderId
        storageSet(STORAGE_FOLDER, result.folderId)
      }
      applyState(result.state)
      toast(`已新建收藏夹「${name}」`)
    } else {
      const result = await rpcCall('watch.write', 'renameFolder', { id: editing, name })
      ui.editingFolder = ''
      ui.folderDraft = ''
      applyState(result.state)
      toast('收藏夹已重命名')
    }
  } catch (cause) {
    toast(errorText(cause))
    const input = refs.folderNav.querySelector('.bw-folder-edit')
    input?.focus()
  }
}

function renderHeaderMeta() {
  const visible = visibleVideos()
  const total = state.videos.length
  const watched = state.videos.filter((video) => video.watched).length
  refs.title.textContent = selectedFolderName()
  if (ui.loadError) {
    refs.countMeta.textContent = '读取失败'
  } else if (ui.search.trim()) {
    refs.countMeta.textContent = `${visible.length} 个匹配 · 共 ${total} 个`
  } else if (ui.selectedFolder === 'all') {
    refs.countMeta.textContent = total
      ? `共 ${total} 个 · 已看 ${watched}`
      : '把 Chrome 里的视频收进来'
  } else {
    refs.countMeta.textContent = `${visible.length} 个`
  }
}

function renderHeaderActions() {
  refs.autoBtn.disabled = isBusy() || ui.loading || !state.videos.length
  refs.chromeBtn.disabled = isBusy() || ui.loading
  refs.importBtn.disabled = isBusy() || ui.loading
  refs.newFolderBtn.disabled = isBusy() || ui.loading
  refs.sortSelect.disabled = isBusy() || ui.loading
  const chromeBusy = isBusy('chrome')
  setIcon(refs.chromeIcon, chromeBusy ? 'refresh' : 'download', 15)
    .classList.toggle('bw-spin', chromeBusy)
  setIcon(refs.importIcon, 'plus', 15)
  const autoBusy = isBusy('auto')
  setIcon(refs.autoBtn, autoBusy ? 'refresh' : 'sparkles', 15)
    .classList.toggle('bw-spin', autoBusy)
}

function renderGrid() {
  const list = visibleVideos()
  const fragment = document.createDocumentFragment()
  for (const video of list) fragment.append(createVideoCard(video))
  refs.grid.replaceChildren(fragment)
}

function createVideoCard(video) {
  const card = el('article', {
    class: `video-card${video.watched ? ' is-watched' : ''}`,
    dataset: { key: video.key },
    draggable: isBusy() ? 'false' : 'true',
  })
  const cover = el('button', {
    class: 'bw-cover',
    type: 'button',
    'aria-label': `用默认浏览器打开：${video.title}`,
    title: '用默认浏览器打开',
  })
  const fallback = () => {
    const node = el('span', { class: 'bw-cover-fallback' }, svgIcon('image', 18), '暂无封面')
    cover.prepend(node)
    return node
  }
  if (video.cover && String(video.cover).startsWith('https://')) {
    const image = el('img', {
      src: video.cover,
      alt: '',
      loading: 'lazy',
      decoding: 'async',
      referrerpolicy: 'no-referrer',
    })
    image.addEventListener('error', () => {
      image.remove()
      if (!cover.querySelector('.bw-cover-fallback')) fallback()
    })
    cover.append(image)
  } else {
    fallback()
  }
  const duration = formatDuration(video.duration)
  if (duration) cover.append(el('span', { class: 'bw-duration', text: duration }))
  cover.append(el('span', { class: 'bw-play-overlay' }, svgIcon('play', 18)))
  cover.addEventListener('click', (event) => {
    event.stopPropagation()
    void openVideo(video.key)
  })
  card.append(cover)

  if (video.watched) {
    card.append(
      el('span', { class: 'bw-watched-badge' }, svgIcon('circleCheck', 13), el('span', { text: '已看' })),
    )
  }

  const menuButton = el('button', {
    class: 'bw-card-menu',
    type: 'button',
    'aria-label': `更多操作：${video.title}`,
    title: '更多操作',
  })
  menuButton.append(svgIcon('ellipsis', 16))
  menuButton.addEventListener('click', (event) => {
    event.stopPropagation()
    openCardMenu(video.key, menuButton.getBoundingClientRect())
  })
  card.append(menuButton)

  const titleButton = el('button', {
    class: 'bw-video-title',
    type: 'button',
    title: video.title,
    text: video.title || video.bvid || '未命名视频',
  })
  titleButton.addEventListener('click', (event) => {
    event.stopPropagation()
    void openVideo(video.key)
  })
  const meta = el('div', { class: 'bw-meta' })
  const authorText = String(video.author || video.bvid || '').trim()
  if (authorText) {
    meta.append(el('span', { class: 'bw-author', text: `UP ${authorText}` }))
  }
  if (Number(video.views) > 0) {
    if (authorText) meta.append(el('span', { class: 'bw-meta-sep', text: '·' }))
    meta.append(el('span', { class: 'bw-views', text: `${formatViews(video.views)}播放` }))
  }
  const info = el('div', { class: 'bw-info' }, titleButton)
  if (meta.childNodes.length) info.append(meta)
  card.append(info)

  card.addEventListener('dragstart', (event) => {
    if (isBusy()) {
      event.preventDefault()
      return
    }
    ui.drag = { key: video.key, folderId: video.folderId || '' }
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', video.key)
    activeDragCard = card
    window.requestAnimationFrame(() => card.classList.add('is-dragging'))
  })
  card.addEventListener('dragend', () => clearDragState())
  card.addEventListener('dragover', (event) => {
    if (!ui.drag || ui.drag.key === video.key) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (!canReorder()) return
    const rect = card.getBoundingClientRect()
    const position = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
    if (ui.drop?.key === video.key && ui.drop.position === position) return
    clearDropClasses()
    ui.drop = { key: video.key, position }
    card.classList.add(position === 'before' ? 'is-drop-before' : 'is-drop-after')
  })
  card.addEventListener('drop', (event) => {
    if (!ui.drag || !canReorder()) {
      clearDragState()
      return
    }
    event.preventDefault()
    event.stopPropagation()
    const draggedKey = ui.drag.key
    const targetKey = video.key
    const position = ui.drop?.position || 'before'
    clearDragState()
    if (draggedKey === targetKey) return
    const order = visibleVideos()
      .map((item) => item.key)
      .filter((key) => key !== draggedKey)
    let index = order.indexOf(targetKey)
    if (index < 0) index = order.length
    if (position === 'after') index += 1
    order.splice(index, 0, draggedKey)
    void reorderVideos(order)
  })
  return card
}

function clearDropClasses() {
  for (const node of refs.grid.querySelectorAll('.is-drop-before, .is-drop-after')) {
    node.classList.remove('is-drop-before', 'is-drop-after')
  }
  ui.drop = null
}

function clearFolderDropTargets() {
  for (const node of refs.folderNav.querySelectorAll('.is-drop-target')) {
    node.classList.remove('is-drop-target')
  }
}

function clearDragState() {
  clearDropClasses()
  clearFolderDropTargets()
  if (activeDragCard) activeDragCard.classList.remove('is-dragging')
  activeDragCard = null
  ui.drag = null
}

function renderEmpty() {
  const visible = visibleVideos()
  if (ui.loading) {
    refs.empty.hidden = true
    return
  }
  if (visible.length > 0) {
    refs.empty.hidden = true
    return
  }
  refs.empty.hidden = false
  refs.empty.querySelector('.bw-empty-mark').replaceChildren(
    svgIcon(ui.loadError ? 'circleAlert' : ui.search.trim() ? 'search' : 'listVideo', 24),
  )
  if (ui.loadError) {
    refs.emptyTitle.textContent = '读取待看失败'
    refs.emptyDesc.textContent = ui.loadError
    setActionButton(refs.emptyChromeBtn, 'download', '收 Chrome 标签页')
    setActionButton(refs.emptyImportBtn, 'plus', '粘贴链接')
    return
  }
  if (ui.search.trim()) {
    refs.emptyTitle.textContent = '没有匹配的视频'
    refs.emptyDesc.textContent = `没有找到包含「${ui.search.trim()}」的标题或 UP 主。`
    return
  }
  if (ui.selectedFolder !== 'all' && state.videos.length > 0) {
    refs.emptyTitle.textContent = `${selectedFolderName()}还是空的`
    refs.emptyDesc.textContent = '可以给视频换一个收藏夹，或直接把卡片拖到左侧的收藏夹。'
    return
  }
  refs.emptyTitle.textContent = '这里还没有视频'
  refs.emptyDesc.textContent = '把 Chrome 里打开着的 B 站视频收进来，或粘贴几条链接。'
}

function renderSyncPill() {
  let iconName = 'cloud'
  let label = '等待同步'
  let tone = 'is-ok'
  if (isBusy('sync')) {
    iconName = 'refresh'
    label = '同步中…'
    tone = 'is-ok'
  } else if (!syncState.configured) {
    iconName = 'cloudOff'
    label = '未配置同步'
    tone = 'is-off'
  } else if (syncState.lastError) {
    iconName = 'circleAlert'
    label = '同步异常'
    tone = 'is-bad'
  } else if (syncState.running) {
    iconName = 'refresh'
    label = '同步中…'
    tone = 'is-ok'
  } else if (syncState.lastSyncAt) {
    iconName = 'cloud'
    label = '已同步'
    tone = 'is-ok'
  }
  refs.syncBtn.classList.remove('is-ok', 'is-bad', 'is-off')
  refs.syncBtn.classList.add(tone)
  refs.syncLabel.textContent = label
  setIcon(refs.syncIcon, iconName, 15)
    .classList.toggle('bw-spin', isBusy('sync') || iconName === 'refresh')

  let footLabel = '等待首次同步'
  let footTone = 'idle'
  if (isBusy('sync')) {
    footLabel = '正在同步…'
    footTone = 'busy'
  } else if (!syncState.configured) {
    footLabel = '云同步未配置'
    footTone = 'off'
  } else if (syncState.lastError) {
    footLabel = '同步异常，可在右上角查看'
    footTone = 'bad'
  } else if (syncState.running) {
    footLabel = '正在同步…'
    footTone = 'busy'
  } else if (syncState.lastSyncAt) {
    footLabel = `已同步 · ${formatRelative(syncState.lastSyncAt)}`
    footTone = 'ok'
  }
  refs.syncFoot.dataset.tone = footTone
  refs.syncFootText.textContent = footLabel

  const syncTitle = syncState.configured
    ? `云同步：${formatDateTime(syncState.lastSyncAt)}${syncState.lastError ? ` · ${syncState.lastError}` : ''}`
    : '在 设置 → 连接 → 云同步 中配置'
  refs.syncBtn.title = syncTitle
  refs.syncFoot.title = syncTitle
  refs.syncBtn.disabled = ui.loading
}

function closeMenus() {
  refs.menuRoot.replaceChildren()
}

function closePopover() {
  refs.popoverRoot.replaceChildren()
  ui.popover = ''
}

function positionMenu(menu, rect) {
  const margin = 8
  const width = menu.offsetWidth || 190
  const height = menu.offsetHeight || 160
  let left = rect.right - width
  left = Math.max(margin, Math.min(window.innerWidth - width - margin, left))
  let top = rect.bottom + 5
  if (top + height > window.innerHeight - margin) top = rect.top - height - 5
  menu.style.left = `${Math.round(left)}px`
  menu.style.top = `${Math.round(Math.max(margin, top))}px`
}

function buildMenu(items, rect) {
  closeMenus()
  closePopover()
  const menu = el('div', { class: 'wf-menu bw-menu', role: 'menu' })
  for (const item of items) {
    if (item.separator) {
      menu.append(el('div', { class: 'bw-menu-sep', role: 'separator' }))
      continue
    }
    const button = el('button', {
      type: 'button',
      role: 'menuitem',
      class: item.danger ? 'is-danger' : undefined,
    })
    if (item.icon) button.append(svgIcon(item.icon, 15))
    button.append(el('span', { text: item.label }))
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      closeMenus()
      void item.action()
    })
    menu.append(button)
  }
  refs.menuRoot.append(menu)
  positionMenu(menu, rect)
}

function openCardMenu(key, rect) {
  const video = state.videos.find((item) => item.key === key)
  if (!video) return
  buildMenu(
    [
      {
        label: '用默认浏览器打开',
        icon: 'externalLink',
        action: () => openVideo(key),
      },
      {
        label: video.watched ? '标记为未看' : '标记为已看',
        icon: 'circleCheck',
        action: () => toggleWatched(key, !video.watched),
      },
      {
        label: '移动到收藏夹…',
        icon: 'folderOpen',
        action: () => openMoveDialog(key),
      },
      { separator: true },
      {
        label: '删除视频',
        icon: 'trash',
        danger: true,
        action: () => confirmDeleteVideo(video),
      },
    ],
    rect,
  )
}

function openFolderMenu(id, rect) {
  const folder = state.folders.find((item) => item.id === id)
  if (!folder) return
  buildMenu(
    [
      {
        label: '重命名',
        icon: 'pencil',
        action: () => startRenameFolder(id),
      },
      {
        label: '删除收藏夹',
        icon: 'trash',
        danger: true,
        action: () => confirmDeleteFolder(folder),
      },
    ],
    rect,
  )
}

function openDialog({ title, body, actions, width }) {
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  closeDialog()
  closeMenus()
  closePopover()
  const titleId = `bw-dialog-title-${Date.now().toString(36)}`
  const overlay = el('div', { class: 'bw-overlay' })
  const dialog = el('section', {
    class: 'bw-dialog',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': titleId,
  })
  if (width) dialog.style.width = `min(${width}px, 100%)`
  const closeButton = iconButton('x', '关闭', () => closeDialog(), 18)
  dialog.append(
    el('header', { class: 'bw-dialog-head' }, el('h2', { id: titleId, text: title }), closeButton),
  )
  const bodyNode = el('div', { class: 'bw-dialog-body' })
  if (body) bodyNode.append(body)
  dialog.append(bodyNode)
  const footer = el('footer', { class: 'bw-dialog-actions' })
  const close = () => closeDialog()
  for (const action of actions || []) {
    const button = el('button', {
      type: 'button',
      class: action.kind || 'wf-btn',
      disabled: Boolean(action.disabled),
    })
    if (action.icon) button.append(svgIcon(action.icon, 15))
    button.append(el('span', { text: action.label }))
    button.addEventListener('click', async () => {
      if (button.disabled) return
      const buttons = footer.querySelectorAll('button')
      buttons.forEach((item) => {
        item.disabled = true
      })
      try {
        await action.onClick?.(close)
      } catch (cause) {
        toast(errorText(cause))
      } finally {
        buttons.forEach((item) => {
          item.disabled = false
        })
      }
    })
    footer.append(button)
  }
  dialog.append(footer)
  overlay.append(dialog)
  overlay.addEventListener('mousedown', (event) => {
    if (event.target === overlay) closeDialog()
  })
  refs.overlayRoot.append(overlay)
  ui.dialogClose = () => {
    overlay.remove()
    ui.dialogClose = null
    if (previousFocus && document.contains(previousFocus)) previousFocus.focus()
  }
  const first = dialog.querySelector('input, textarea, select, button:not([aria-label="关闭"])')
  window.requestAnimationFrame(() => first?.focus())
  return { dialog, body: bodyNode, footer, close }
}

function closeDialog() {
  if (ui.dialogClose) ui.dialogClose()
}

function openImportDialog() {
  if (isBusy()) return
  const textarea = el('textarea', {
    class: 'wf-textarea',
    rows: '7',
    placeholder: '粘贴 B 站视频链接，每行一个；也可以直接粘贴带 BV 号的分享文案',
    'aria-label': '导入链接或分享文案',
  })
  const fileInput = el('input', {
    type: 'file',
    accept: '.txt,.html,.htm,text/plain,text/html',
    hidden: true,
  })
  const fileButton = el('button', { class: 'wf-btn', type: 'button' }, svgIcon('upload', 15), el('span', { text: '选择文本或书签文件' }))
  const fileHint = el('span', { class: 'bw-file-hint', text: '支持 .txt、.html 书签导出文件' })
  fileButton.addEventListener('click', () => fileInput.click())
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      textarea.value = textarea.value.trim() ? `${textarea.value.trim()}\n${text}` : text
      fileHint.textContent = `已读取 ${file.name}`
      textarea.focus()
    } catch (cause) {
      toast(`读取文件失败：${errorText(cause)}`)
    }
  })
  const autoCheck = el('input', { type: 'checkbox' })
  autoCheck.checked = true
  const autoLabel = el(
    'label',
    { class: 'bw-check-row' },
    autoCheck,
    el('span', { text: '同时按标题自动建立收藏夹并归类（只整理未分类的视频）' }),
  )
  const folderSelect = el('select', { class: 'wf-select', 'aria-label': '放入收藏夹' })
  folderSelect.append(el('option', { value: '', text: '未分类' }))
  for (const folder of state.folders) {
    folderSelect.append(el('option', { value: folder.id, text: folder.name }))
  }
  if (ui.selectedFolder !== 'all' && ui.selectedFolder !== 'unfiled') {
    folderSelect.value = ui.selectedFolder
  }
  const syncFolderState = () => {
    folderSelect.disabled = autoCheck.checked
  }
  autoCheck.addEventListener('change', syncFolderState)
  syncFolderState()
  const body = el(
    'div',
    {},
    textarea,
    el('div', { class: 'bw-file-row' }, fileButton, fileHint, fileInput),
    autoLabel,
    el('label', { class: 'wf-field' }, el('span', { text: '放入收藏夹' }), folderSelect),
  )
  const errorLine = el('p', { class: 'bw-form-error', role: 'alert' })
  body.append(errorLine)
  const dialog = openDialog({
    title: '导入 B 站视频',
    body,
    width: 560,
    actions: [
      { label: '取消', onClick: (close) => close() },
      {
        label: '开始导入',
        kind: 'wf-btn wf-btn-primary',
        icon: 'check',
        onClick: async (close) => {
          errorLine.textContent = ''
          const text = textarea.value.trim()
          if (!text) {
            errorLine.textContent = '请先粘贴视频链接或选择文件。'
            textarea.focus()
            return
          }
          if (!extractBvids(text).length) {
            errorLine.textContent = '没有识别到 B 站 BV 号，请检查链接是否完整。'
            textarea.focus()
            return
          }
          const auto = autoCheck.checked
          const folderId = auto ? '' : folderSelect.value
          close()
          await importUrls(text, folderId, auto)
        },
      },
    ],
  })
  window.requestAnimationFrame(() => textarea.focus())
  return dialog
}

function openMoveDialog(key) {
  const video = state.videos.find((item) => item.key === key)
  if (!video) return
  const selected = video.folderId || ''
  const radios = []
  const list = el('div', { class: 'bw-radio-list' })
  const options = [{ id: '', name: '未分类' }, ...state.folders.map((folder) => ({ id: folder.id, name: folder.name }))]
  for (const option of options) {
    const input = el('input', {
      type: 'radio',
      name: 'bw-move-folder',
      value: option.id,
    })
    input.checked = option.id === selected
    radios.push({ input, option })
    const label = el(
      'label',
      { class: `bw-option${input.checked ? ' is-selected' : ''}` },
      input,
      el(
        'span',
        { class: 'bw-option-main' },
        el('span', { class: 'bw-option-title', text: option.name }),
        option.id
          ? el('span', {
              class: 'bw-option-desc',
              text: `${state.videos.filter((item) => item.folderId === option.id).length} 个视频`,
            })
          : el('span', { class: 'bw-option-desc', text: '不放进任何收藏夹' }),
      ),
    )
    input.addEventListener('change', () => {
      for (const item of list.querySelectorAll('.bw-option')) item.classList.remove('is-selected')
      label.classList.add('is-selected')
    })
    list.append(label)
  }
  const dialog = openDialog({
    title: `移动「${video.title}」`,
    body: list,
    width: 440,
    actions: [
      { label: '取消', onClick: (close) => close() },
      {
        label: '移动',
        kind: 'wf-btn wf-btn-primary',
        onClick: async (close) => {
          const picked = radios.find((item) => item.input.checked)?.option.id ?? ''
          close()
          await moveVideosToFolder([key], picked)
        },
      },
    ],
  })
  return dialog
}

function confirmDeleteVideo(video) {
  const body = el(
    'p',
    { class: 'bw-confirm-copy' },
    '将从待看列表移除「',
    video.title,
    '」。B 站上的原视频不会受到影响。',
  )
  openDialog({
    title: '删除视频？',
    body,
    width: 420,
    actions: [
      { label: '取消', onClick: (close) => close() },
      {
        label: '删除',
        kind: 'wf-btn wf-btn-danger',
        icon: 'trash',
        onClick: async (close) => {
          close()
          await deleteVideos([video.key])
        },
      },
    ],
  })
}

function confirmDeleteFolder(folder) {
  const count = state.videos.filter((video) => video.folderId === folder.id).length
  const body = el(
    'p',
    { class: 'bw-confirm-copy' },
    `删除收藏夹「${folder.name}」后，里面的 ${count} 个视频会保留并移到“未分类”。`,
  )
  openDialog({
    title: '删除收藏夹？',
    body,
    width: 430,
    actions: [
      { label: '取消', onClick: (close) => close() },
      {
        label: '删除收藏夹',
        kind: 'wf-btn wf-btn-danger',
        icon: 'trash',
        onClick: async (close) => {
          close()
          await deleteFolder(folder.id)
        },
      },
    ],
  })
}

function openAutoDialog() {
  if (isBusy() || !state.videos.length) return
  const options = [
    {
      value: 'unfiled',
      title: '只整理未分类的视频',
      desc: '保留已经放进收藏夹的视频，只把“未分类”按标题关键词归类。',
    },
    {
      value: 'all',
      title: '重新整理全部视频',
      desc: '按标题关键词重新归类全部视频，可能覆盖你手动移动到收藏夹的结果。',
    },
  ]
  let picked = 'unfiled'
  const list = el('div', { class: 'bw-radio-list' })
  const radios = []
  for (const option of options) {
    const input = el('input', { type: 'radio', name: 'bw-auto-mode', value: option.value })
    input.checked = option.value === picked
    const label = el(
      'label',
      { class: `bw-option${input.checked ? ' is-selected' : ''}` },
      input,
      el(
        'span',
        { class: 'bw-option-main' },
        el('span', { class: 'bw-option-title', text: option.title }),
        el('span', { class: 'bw-option-desc', text: option.desc }),
      ),
    )
    input.addEventListener('change', () => {
      picked = option.value
      for (const item of list.querySelectorAll('.bw-option')) item.classList.remove('is-selected')
      label.classList.add('is-selected')
    })
    radios.push({ input, option })
    list.append(label)
  }
  openDialog({
    title: '自动整理收藏夹',
    body: list,
    width: 500,
    actions: [
      { label: '取消', onClick: (close) => close() },
      {
        label: '开始整理',
        kind: 'wf-btn wf-btn-primary',
        icon: 'sparkles',
        onClick: async (close) => {
          close()
          await autoClassify(picked === 'all')
        },
      },
    ],
  })
}

function openSyncPopover() {
  if (ui.popover === 'sync') {
    closePopover()
    return
  }
  closePopover()
  closeMenus()
  ui.popover = 'sync'
  refreshSyncPopover()
}

function refreshSyncPopover() {
  if (ui.popover !== 'sync') return
  const rect = refs.syncBtn.getBoundingClientRect()
  const pop = el('section', {
    class: 'bw-pop',
    role: 'dialog',
    'aria-label': '同步状态',
  })
  let headline = '已随文溯同步'
  let iconName = 'cloud'
  if (!syncState.configured) {
    headline = '还没有配置云同步'
    iconName = 'cloudOff'
  } else if (syncState.lastError) {
    headline = '最近一次同步失败'
    iconName = 'circleAlert'
  } else if (syncState.running || isBusy('sync')) {
    headline = '正在同步…'
    iconName = 'refresh'
  }
  pop.append(
    el(
      'div',
      { class: 'bw-pop-head' },
      el('span', { text: headline }),
      svgIcon(iconName, 16),
    ),
  )
  const meta = el('div', { class: 'bw-pop-meta' })
  if (syncState.configured) {
    meta.append(el('span', { text: `上次同步：${formatRelative(syncState.lastSyncAt)}（${formatDateTime(syncState.lastSyncAt)}）` }))
    meta.append(
      el('span', {
        text: syncState.autoEnabled
          ? `自动同步已开启，每 ${syncState.autoMinutes || 1} 分钟检查一次`
          : '自动同步已关闭，可手动立即同步',
      }),
    )
  } else {
    meta.append(
      el('span', {
        text: '在 设置 → 连接 → 云同步 中配置服务器后，待看列表和收藏夹会和笔记、白板一起同步。',
      }),
    )
  }
  pop.append(meta)
  if (syncState.lastError) {
    pop.append(el('div', { class: 'bw-pop-error', text: syncState.lastError }))
  }
  if (!syncState.configured) {
    pop.append(
      el('p', {
        class: 'bw-pop-note',
        text: '同步数据只在你的文溯同步服务器和本机之间传输；封面图片仍按需从 B 站 CDN 加载。',
      }),
    )
  }
  const actions = el('div', { class: 'bw-pop-actions' })
  if (syncState.configured) {
    const nowButton = el('button', {
      class: 'wf-btn wf-btn-primary',
      type: 'button',
      disabled: isBusy('sync') || syncState.running,
    }, svgIcon('refresh', 15), el('span', { text: isBusy('sync') ? '同步中…' : '立即同步' }))
    nowButton.addEventListener('click', () => void syncNow())
    actions.append(nowButton)
  }
  const refreshButton = el('button', { class: 'wf-btn', type: 'button' }, svgIcon('refresh', 15), el('span', { text: '刷新状态' }))
  refreshButton.addEventListener('click', () => void refreshSyncState(true))
  actions.append(refreshButton)
  pop.append(actions)
  refs.popoverRoot.replaceChildren(pop)
  const width = pop.offsetWidth || 300
  let left = rect.right - width
  left = Math.max(10, Math.min(window.innerWidth - width - 10, left))
  let top = rect.bottom + 6
  const height = pop.offsetHeight || 220
  if (top + height > window.innerHeight - 10) top = Math.max(10, rect.top - height - 6)
  pop.style.left = `${Math.round(left)}px`
  pop.style.top = `${Math.round(top)}px`
}

async function refreshSyncState(force = false) {
  if (!inIframe) return
  try {
    const next = await rpcCall('watch.read', 'syncStatus')
    if (next && typeof next === 'object') {
      syncState = {
        configured: Boolean(next.configured),
        autoEnabled: Boolean(next.autoEnabled),
        autoMinutes: Number(next.autoMinutes) || 1,
        lastSyncAt: Number(next.lastSyncAt) || 0,
        lastError: String(next.lastError || ''),
        running: Boolean(next.running) || Boolean(next.configured && next.running),
      }
    }
  } catch (cause) {
    if (force) toast(`读取同步状态失败：${errorText(cause)}`)
  }
  renderSyncPill()
  refreshSyncPopover()
}

async function refreshFromHost(silent = false) {
  if (!silent) {
    ui.loading = true
    showProgress('正在读取待看…', true)
  } else {
    showProgress('正在刷新待看…', false)
  }
  try {
    const next = await rpcCall('watch.read', 'state')
    ui.loadError = ''
    applyState(next)
    if (!silent) ui.loading = false
  } catch (cause) {
    const message = errorText(cause)
    if (!ui.hydrated && !silent) {
      ui.loadError = message
      ui.loading = false
      renderAll()
    } else if (silent) {
      // Keep existing content visible; a transient refresh failure is not fatal.
    } else {
      toast(`刷新失败：${message}`)
    }
  } finally {
    hideProgress()
    if (!silent) {
      ui.loading = false
      renderAll()
    }
    if (inIframe) void refreshSyncState(false)
    markHydrated()
  }
}

function markPainted() {
  if (ui.painted) return
  ui.painted = true
  requestAnimationFrame(() => requestAnimationFrame(() => {
    postToHost('pane:painted')
  }))
}

function markHydrated() {
  if (ui.hydrated) return
  ui.hydrated = true
  requestAnimationFrame(() => requestAnimationFrame(() => {
    postToHost('pane:hydrated')
  }))
}

async function openVideo(key) {
  const video = state.videos.find((item) => item.key === key)
  if (!video) return
  if (!inIframe) {
    toast('宿主内会用系统默认浏览器打开这个视频')
    return
  }
  if (opening.has(key)) return
  opening.add(key)
  try {
    const result = await rpcCall('watch.write', 'open', { key })
    if (result?.state) applyState(result.state)
  } catch (cause) {
    toast(`打开失败：${errorText(cause)}`)
  } finally {
    opening.delete(key)
  }
}

async function importUrls(text, folderId, autoClassify) {
  setBusy('import', '正在读取视频信息并加入待看…', true)
  try {
    const result = await rpcCall('watch.write', 'importUrls', { text, folderId, autoClassify })
    applyState(result.state)
    if (autoClassify) ui.selectedFolder = 'all'
    else if (folderId) ui.selectedFolder = folderId
    else ui.selectedFolder = 'unfiled'
    storageSet(STORAGE_FOLDER, ui.selectedFolder)
    renderAll()
    const parts = [`已加入 ${result.added} 个视频`]
    if (result.skipped) parts.push(`跳过 ${result.skipped} 个重复`)
    if (result.failed) parts.push(`${result.failed} 个未取到标题，已保留链接`)
    toast(parts.join('，'))
  } catch (cause) {
    toast(`导入失败：${errorText(cause)}`)
  } finally {
    setBusy('')
  }
}

async function collectChrome() {
  if (isBusy() || ui.loading) return
  setBusy('chrome', '正在读取 Chrome 会话并获取视频信息…', true)
  try {
    const result = await rpcCall('watch.write', 'importChromeTabs', { folderId: '', autoClassify: true })
    applyState(result.state)
    ui.selectedFolder = 'all'
    storageSet(STORAGE_FOLDER, 'all')
    renderAll()
    if (result.added > 0) {
      const parts = [`从 Chrome 收进 ${result.added} 个视频`]
      if (result.skipped) parts.push(`跳过 ${result.skipped} 个重复`)
      if (result.failed) parts.push(`${result.failed} 个未取到标题，已保留链接`)
      toast(parts.join('，'))
    } else {
      toast(`没有新视频${result.skipped ? `，跳过 ${result.skipped} 个已存在视频` : ''}`)
    }
  } catch (cause) {
    toast(`读取 Chrome 失败：${errorText(cause)}`)
  } finally {
    setBusy('')
  }
}

async function autoClassify(reclassifyAll) {
  if (isBusy()) return
  setBusy('auto', '正在按标题整理收藏夹…', true)
  try {
    const result = await rpcCall('watch.write', 'autoClassify', { reclassifyAll })
    applyState(result.state)
    toast(`整理了 ${result.moved} 个视频，新建 ${result.foldersCreated} 个收藏夹`)
  } catch (cause) {
    toast(`整理失败：${errorText(cause)}`)
  } finally {
    setBusy('')
  }
}

async function toggleWatched(key, watched) {
  try {
    const result = await rpcCall('watch.write', 'update', { key, watched })
    applyState(result.state)
  } catch (cause) {
    toast(`更新失败：${errorText(cause)}`)
  }
}

async function deleteVideos(keys) {
  if (!keys.length) return
  try {
    const result = await rpcCall('watch.write', 'delete', { keys })
    applyState(result.state)
    toast(keys.length > 1 ? `已删除 ${keys.length} 个视频` : '已从待看列表删除')
  } catch (cause) {
    toast(`删除失败：${errorText(cause)}`)
  }
}

async function moveVideosToFolder(keys, folderId) {
  if (!keys.length) return
  const current = state.videos.find((video) => video.key === keys[0])
  if (keys.length === 1 && current && (current.folderId || '') === (folderId || '')) return
  try {
    const result = await rpcCall('watch.write', 'setFolder', { keys, folderId })
    applyState(result.state)
    const label = folderId ? state.folders.find((folder) => folder.id === folderId)?.name || '收藏夹' : '未分类'
    toast(`已移到「${label}」`)
  } catch (cause) {
    toast(`移动失败：${errorText(cause)}`)
  }
}

async function reorderVideos(keys) {
  try {
    const result = await rpcCall('watch.write', 'reorder', { keys })
    applyState(result.state)
  } catch (cause) {
    toast(`排序失败：${errorText(cause)}`)
  }
}

async function deleteFolder(id) {
  try {
    const result = await rpcCall('watch.write', 'deleteFolder', { id })
    if (ui.selectedFolder === id) {
      ui.selectedFolder = 'unfiled'
      storageSet(STORAGE_FOLDER, ui.selectedFolder)
    }
    applyState(result.state)
    toast('收藏夹已删除，视频保留在未分类')
  } catch (cause) {
    toast(`删除失败：${errorText(cause)}`)
  }
}

async function syncNow() {
  if (isBusy()) return
  if (!syncState.configured) {
    toast('先在 设置 → 连接 → 云同步 中配置同步')
    return
  }
  setBusy('sync', '正在同步待看列表…', true)
  try {
    const report = await rpcCall('watch.write', 'syncNow')
    await refreshFromHost(true)
    await refreshSyncState(false)
    const pushed = Number(report?.pushed) || 0
    const pulled = Number(report?.pulled) || 0
    const conflicts = Number(report?.conflicts) || 0
    if (pushed || pulled || conflicts) {
      const parts = [`同步完成：推送 ${pushed} 条，拉取 ${pulled} 条`]
      if (conflicts) parts.push(`冲突 ${conflicts} 条`)
      toast(parts.join('，'))
    } else {
      toast('同步完成，没有新变化')
    }
  } catch (cause) {
    toast(`同步失败：${errorText(cause)}`)
    await refreshSyncState(false)
  } finally {
    setBusy('')
  }
}

function wireStaticEvents() {
  setIcon(refs.newFolderBtn, 'plus', 15)
  setIcon(refs.autoBtn, 'sparkles', 15)
  setIcon(refs.searchIcon, 'search', 15)
  setIcon(refs.chromeIcon, 'download', 15)
  setIcon(refs.importIcon, 'plus', 15)
  setIcon(refs.syncIcon, 'cloud', 15)
  setActionButton(refs.emptyChromeBtn, 'download', '收 Chrome 标签页')
  setActionButton(refs.emptyImportBtn, 'plus', '粘贴链接')
  refs.newFolderBtn.addEventListener('click', startNewFolder)
  refs.searchInput.addEventListener('input', () => {
    ui.search = refs.searchInput.value
    if (ui.search.trim()) closeMenus()
    renderSidebarSelectedOnly()
    renderHeaderMeta()
    renderGrid()
    renderEmpty()
  })
  refs.sortSelect.addEventListener('change', () => {
    const next = refs.sortSelect.value
    if (!SORT_OPTIONS.has(next)) return
    ui.sort = next
    storageSet(STORAGE_SORT, next)
    renderGrid()
  })
  refs.autoBtn.addEventListener('click', openAutoDialog)
  refs.chromeBtn.addEventListener('click', () => void collectChrome())
  refs.emptyChromeBtn.addEventListener('click', () => void collectChrome())
  refs.importBtn.addEventListener('click', openImportDialog)
  refs.emptyImportBtn.addEventListener('click', openImportDialog)
  refs.syncBtn.addEventListener('click', (event) => {
    event.stopPropagation()
    openSyncPopover()
  })
  document.addEventListener('click', (event) => {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : []
    if (!path.includes(refs.menuRoot) && !refs.menuRoot.contains(event.target)) closeMenus()
    if (!path.includes(refs.popoverRoot) && !path.includes(refs.syncBtn)) closePopover()
  })
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    if (ui.dialogClose) {
      event.preventDefault()
      closeDialog()
      return
    }
    if (refs.menuRoot.childNodes.length) {
      event.preventDefault()
      closeMenus()
      return
    }
    if (ui.popover) {
      event.preventDefault()
      closePopover()
    }
  })
  window.addEventListener('resize', () => {
    closeMenus()
    if (ui.popover) refreshSyncPopover()
  })
  window.addEventListener('dragend', clearDragState)
  document.addEventListener('dragover', (event) => {
    if (ui.drag && !event.defaultPrevented) {
      event.preventDefault()
      event.dataTransfer.dropEffect = 'move'
    }
  })
}

function renderSidebarSelectedOnly() {
  for (const row of refs.folderNav.querySelectorAll('.bw-folder-row')) {
    const selected = row.dataset.folder === ui.selectedFolder
    row.classList.toggle('is-active', selected)
    if (selected) row.setAttribute('aria-current', 'page')
    else row.removeAttribute('aria-current')
  }
}

function setupFixture() {
  state = { videos: fixture.videos.map((video) => ({ ...video })), folders: fixture.folders.map((folder) => ({ ...folder })) }
  syncState = {
    configured: false,
    autoEnabled: false,
    autoMinutes: 1,
    lastSyncAt: 0,
    lastError: '',
    running: false,
  }
  ui.loading = false
  renderAll()
  if (!reducedMotion) {
    // Fixture is only for standalone preview; no timers are needed.
  }
}

async function init() {
  wireStaticEvents()
  if (!inIframe) {
    const savedSort = window.localStorage.getItem(STORAGE_SORT)
    if (savedSort && SORT_OPTIONS.has(savedSort)) ui.sort = savedSort
    refs.sortSelect.value = ui.sort
    setupFixture()
    return
  }
  showProgress('正在读取待看…', true)
  postToHost('pane:ready')
  // The static shell and local progress line are already visible in the DOM.
  markPainted()
  const [savedSort, savedFolder] = await Promise.all([
    storageGet(STORAGE_SORT),
    storageGet(STORAGE_FOLDER),
  ])
  if (savedSort && SORT_OPTIONS.has(savedSort)) ui.sort = savedSort
  if (savedFolder) ui.selectedFolder = savedFolder
  refs.sortSelect.value = ui.sort
  await Promise.all([refreshFromHost(false), refreshSyncState(false)])
  window.setInterval(() => {
    if (!inIframe || !ui.active || ui.busy || ui.loading) return
    const previousSyncAt = syncState.lastSyncAt
    void refreshSyncState(false).then(() => {
      if (syncState.lastSyncAt && syncState.lastSyncAt !== previousSyncAt) {
        void refreshFromHost(true)
      }
    })
  }, 15_000)
}

void init()
