# 待看（biliwatch.workbench）

文溯的 B 站视频收束插件：把浏览器里散落的视频标签页收进一个独立的待看列表，不写入 B 站官方的稍后再看或收藏夹。

## 功能

- **封面卡片**：16:9 封面、时长角标、已看标记，标题两行截断，下面显示 UP 主与播放量。
- **从 Chrome 收束**：读取本机 Chrome 默认配置目录的 `Sessions/Session_*` 会话文件，提取其中的 B 站视频 BV 号，再通过 B 站公开接口补全标题、UP 主、时长、播放量和封面。只读取在本机，不上传会话文件。
- **手动导入**：粘贴多条链接或分享文案，也可以选择 `.txt` 或 Chrome 书签导出的 `.html` 文件；自动去重。
- **收藏夹与分类**：手动新建、重命名、删除收藏夹；把卡片拖到左侧收藏夹即可移动；也可以按标题关键词自动建立并归类到“游戏 / 时事 · 社会 / AI · 编程 / 知识 · 科技 / 影视 · 娱乐 / 生活 · 美食 / 其他”。
- **排序**：支持手动拖拽排序，以及最近添加、最近打开、标题、时长、UP 主排序。
- **同步**：视频和收藏夹写入宿主 SQLite 的 `watch_videos` / `watch_folders` 表，并加入文溯现有同步表集合。配置文溯云同步后随笔记一起跨设备同步；插件私有存储只保存排序方式和上次选中的收藏夹。
- **默认浏览器打开**：点击封面或标题调用宿主 `open_external_url`，用系统默认浏览器打开 B 站视频页，并记录最近打开时间。

## 安装

先确保文溯本体已包含 `watch` 宿主能力（`margin` 仓库的 `feat/native-production-facts-ui` 分支），然后二选一：

1. 在 GitHub Releases 下载 `biliwatch.workbench-0.1.0.zip`，打开文溯「插件」页点击「从 ZIP 安装」。
2. 或在本仓库运行：

```powershell
npm run verify
npm run install:local
```

然后重启或刷新文溯，在「插件」页启用「待看」并授权。左侧轨道会出现「待看」入口（路由 `#/watch`）。

`npm run verify` 只依赖 Node 内置模块，不需要 `npm install`。

## 结构

- `index.html` + `src/app.js` + `src/app.css`：面板源文件，零构建依赖。
- `src/styles/workbench-base.css`：与宿主同字节的公共视觉基底，由宿主 `npm run styles:sync` 同步。
- `tools/build.mjs`：把源文件复制到 `site/` 并改成站点相对路径。
- `tools/install-local.mjs`：安装到 `%APPDATA%\com.yebian.notes\plugins\biliwatch.workbench`。
- `plugin/plugin.json`：声明 `watch.read` / `watch.write` 能力，以及封面所需的 `network:*.hdslb.com` 权限。

## 诚实边界

- Chrome 导入读取的是本机会话文件，不是 Chrome 扩展的实时标签页枚举；会话命令按打开顺序写入，因此可能包含最近恢复/关闭过的视频页。交付时已打开的 B 站视频页是按实时标签页清单单独收束的，之后点「收 Chrome」按会话文件收束。
- 会话文件在 Chrome 运行时可能被占用；实现会跳过不可读或空文件，选最新的可读会话。某个视频取不到元数据时仍会保留 BV 链接，标题临时显示 BV 号。
- 封面按需从 `i0/i1/i2.hdslb.com` 加载 480×270 WebP 缩略图，不落本地缓存；断网时显示占位封面。
- 同步依赖文溯已配置的云同步；未配置时列表仍保存在本机，并在顶部显示“未配置同步”。
- 这不修改 B 站账号数据，也不调用 B 站收藏/稍后再看写接口。
