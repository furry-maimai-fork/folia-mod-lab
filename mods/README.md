# mods/

把模组文件夹放在这里，例如：

```
mods/
  letterpress/
    mod.json
    client.mjs
    ...
  zichao/
    mod.json
    client.mjs
    ...
```

服务器只扫描带有 `mod.json`、且 `client.mjs` 里注册了 `folia.registries.visualizers` 或 `folia.registries.backgrounds` 的模组。刷新页面或点「重新扫描 mods/」即可。
