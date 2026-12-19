# VaMoon AI 浏览器 · DeepSeek Harness 插件

> 预览版 / Preview：已用独立的 VaMoon 桌面环境验证 MCP 状态调用；此分支不是 DSH 官方收录或正式发行。

用 DeepSeek Harness（DSH）调用这台电脑上已经安装、启动并授权的 **VaMoon AI Browser Core**。本插件只连接 VaMoon 的本机 MCP 接口，不内置或重新分发浏览器内核、桌面程序或商业套件，不自动启动浏览器。

## 本地试用 / Local setup

本版适配 **DSH 0.3.0-rc.4**，使用该版本要求的 Node.js。从 [VaMoon 连接说明](https://zeyuan-xinyi.com/browser-connect.html) 核对已安装的本地连接器。只使用官方安装提供的桥接脚本；路径仅保留在本机。

以下命令在已检出的 VaMoon Browser SDK 仓库根目录执行：

~~~powershell
$env:VAMOON_DSH_BRIDGE = "C:\path\to\your\installed\bridge.mjs"
dsh --profile vamoon-demo --from-default-profile web --dump-config
dsh plugin --profile vamoon-demo add ./integrations/deepseek-harness
dsh --profile vamoon-demo --dump-config
dsh --profile vamoon-demo
~~~

若已有 `vamoon-demo`，跳过首次创建命令；`--from-default-profile` 会重建同名配置。启动后先在示例配置中发现 `mcp__vamoon__load_tools`，加载并调用 `browser_status`。发现工具不意味着浏览器在线；以真实调用结果为准。测试网页读取时，只使用已经授权的标签页。不自动登录或自动授予额外权限。卸载：`dsh plugin --profile vamoon-demo remove vamoon-browser-dsh`。

Only a trusted local connector is started, never the browser. Keep `VAMOON_DSH_BRIDGE` local. It is a path, not a key. DSH receives tool results you choose to use; its selected model and session settings determine what is transmitted. Browser rules and approvals remain in VaMoon. Loading a tool does not grant access.

本包保留 VaMoon 原有标识。MIT 不单独授予 VaMoon 的商标或 Logo 使用权。VaMoon 品牌及桌面运行时归 VaMoon；本插件是独立集成，不代表 DeepSeek 官方背书。[VaMoon Browser SDK](https://github.com/thitrang20160-cell/vamoon-browser-sdk) · [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)。MIT 只适用于适配包，不改变桌面端或商业套件的许可。
