# VaMoon Browser SDK

**Explore a visible browser from an authorized MCP client.** Read interactive snapshots, check optional capabilities and build integrations. This repository contains the open client, examples and agent instructions. Install the desktop runtime separately.

[Download VaMoon](https://zeyuan-xinyi.com/download.html) · [Connect a client](https://zeyuan-xinyi.com/browser-connect.html) · [中文说明](#中文说明)

## Quick start

Use Node.js 22 or later. The client helper and unit tests use Node.js only. The optional discovery command also uses the official MCP TypeScript SDK.

```sh
git clone https://github.com/thitrang20160-cell/vamoon-browser-sdk.git
cd vamoon-browser-sdk
node --test client.test.mjs
npm install --ignore-scripts
node cli.mjs "/absolute/path/to/installed/bridge.mjs"
```

Use the trusted local bridge path shown in your VaMoon MCP client configuration. The CLI starts that local connector and lists declared tool names only. It never starts a desktop session or requests a page. For an existing OAuth connection, skip the CLI and use your MCP host directly.

```js
import { connectVaMoon } from './client.mjs';

export async function capabilities(connectedClient) {
  const va = await connectVaMoon(connectedClient);
  return va.list().map(tool => tool.name);
}
```

See [read-only inspection](examples/inspect.mjs) and the [agent skill](skills/vamoon-browser/SKILL.md). Tool availability depends on the installed desktop version and modules. Authorization is enforced by the host. Check for pauses and current ownership. Never replay a write when its receipt is missing.

## DeepSeek Harness (DSH)

[VaMoon AI Browser Core integration for DSH](integrations/deepseek-harness/) connects the installed VaMoon desktop through its local MCP bridge. The adapter does not contain the browser runtime.

## 中文说明

VaMoon 是通用 AI 浏览器。这里提供独立的 MCP 开发工具、命令行和接入示例。跨境选品等功能由可选模块提供。浏览器应用、商业套件和在线服务分别提供，适用各自条款。

1. 从[官网](https://zeyuan-xinyi.com/download.html)安装并启动桌面端。已有 MCP 连接可直接复用。
2. 用 `list()` 查看工具说明，用 `has(name)` 判断可选模块。更改模块后重新连接。
3. `snapshot(tabId)` 读取已授权标签。支持的版本可用 `snapshot(tabId, previousSnapshotId)` 读取增量。旧版本使用完整快照。
4. `call(name, args)` 返回原始 MCP 结果。请遵守用户授权、站点权限和请求回执规则。

如果这个 SDK 帮你接入了 VaMoon，欢迎给项目点颗 Star。下载、授权和更新均无需点星。

## License

[MIT](LICENSE) applies to the SDK. The standalone [ClawHub instructions](skills/vamoon-ai-browser/SKILL.md) use MIT-0. This one-file skill is intended for users who already have an MCP connection. Desktop releases, optional services, third-party dependencies and separately distributed skills retain their own licenses.
