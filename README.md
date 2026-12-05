# Folia Mod Lab

Folia / Folium 的背景与歌词动画调试台：内置 18 个 Folia 歌词样式 + 6 个背景，也可以调试 `mods/` 里的第三方模组。

- 本地 Node 服务器，无需构建；
- **必填**：歌词文件 + 音频文件；
- **可选**：字体文件；
- 内置样式直接复用 Folia 的 `dev/perf` 舞台（`VisualizerRenderer` + Folia stores），不是静态截图；
- 模组放入 `mods/` 自动扫描，只接受注册了 `folium.registries.visualizers` / `backgrounds` 的模组；
- 模组设置面板按注册的 settings schema 自动生成。

## 启动

```bash
cd folia-mod-lab
node server.mjs
# http://127.0.0.1:7400/
```

环境变量：

- `LAB_PORT`：端口，默认 `7400`
- `LAB_MODS_DIR`：模组目录，默认 `./mods`

## 目录

```
folia-mod-lab/
  server.mjs          # 静态服务器、mods 扫描、内置样式素材上传
  mods/               # 放模组（mod.json 所在的那一层）
  app/
    index.html        # 主页面
    main.js           # 上传、LRC 解析、音频时钟、设置面板
    preview.html      # 模组舞台 iframe
    preview.js        # 最小 Folium 宿主
    builtin/          # Folia dev/perf 的静态构建（18 样式 + 背景）
  data/perf-song/     # 内置样式运行时素材，上传后写入
```

## 部署到 GitHub Pages（纯静态）

内置样式和上传功能不需要 Node：歌词写入 sessionStorage，音频用浏览器 blob URL，内置样式 iframe 通过 ?labAudio= 读取。仓库自带 .github/workflows/pages.yml，把 pp/ 整个目录发到 GitHub Pages 即可。

- Pages 地址形如 https://<user>.github.io/folia-mod-lab/ 也能用（路径已改成相对）；
- 模组目录需要本地 
ode server.mjs，Pages 上没有文件系统扫描；
- 想本地模拟 Pages：
px serve app 或 python -m http.server -d app。

## 使用

1. 上传 `.lrc` / `.txt` / `.json` 歌词；
2. 上传 mp3 / wav / flac / ogg 音频；
3. 选择「Folia 内置样式」或「模组」；
4. 内置样式选歌词样式和背景，点「加载内置样式」；
5. 模组模式从 `mods/` 列表选择，设置面板自动出现。

内置样式的音频由调试台播放，Folia perf 舞台同步播放同一段素材（舞台本身静音）；模组的音频时钟由调试台直接喂给模组。

## 内置样式

歌词样式：`cadenza`、`cappella`、`claddagh`、`classic`、`diorama`、`nebbia`、`fume`、`hanabi`、`lumiere`、`machi`、`metaphor`、`monet`、`partita`、`pendolo`、`sonnet`、`still`、`tempera`、`tilt`。

背景：`latent`、`common`、`monet`、`nomand`、`sora`、`url`。

内置样式的可调参数由 Folia 样式自己的 tuning schema 生成（数字/布尔），背景参数暂未展开；模组设置全部展开。

## 模组要求

`mods/<name>/mod.json` 存在，`client` 指向的 ESM 模块在 `activate(folium)` 时注册 visualizer 或 background。服务器会读 `client.mjs`，只有出现对应注册的模组才会列出来。

## 已知限制

- 内置背景的细项参数暂未展开；
- 字体上传对内置样式和第三方模组都生效；
- 不支持音源、播放器、面板类模组。

## 许可

工具本身 AGPL-3.0-or-later。内置样式来自 Folia（AGPL-3.0），`app/builtin` 是 Folia `dev/perf` 的构建产物。
