# AGENTS.md

本文件只覆盖一件事：把 dsh-zoteroplugin 提交到 dsh.so 插件市场。项目的其他约定见 `CONTEXT.md` 与 `docs/`。

dsh.so 是独立社区项目（页面自述 independent community resource and is not affiliated with DeepSeek AI），审核与收录走它自己的规则，不走 DeepSeek 官方渠道。

## 何时需要提交

- 版本已发布、想让 dsh.so 用户装到新版本 → 提交。服务端每次提交都会重新抓取、重新扫描同一份仓库。
- 只改 README、文档、内部实现，不影响可安装产物 → 等下一次版本发布再提交。
- 想让插件出现在 dsh.so 市场首页索引 → 不走提交流程（索引规则见下方链接）。

## 提交步骤

入口：https://www.dsh.so/submit/ （中文页 https://www.dsh.so/zh/submit/ ）

1. 在「Repository URL or npm package」输入框填 `github.com/ECHOUniverse/dsh-zoteroplugin`（或 npm 包名 `@hanxu131/dsh-zotero`），Entry type 选 `dsh plugin`（默认项）。完成标准：输入框没有校验报错。
2. 点 `Run checks` 等检查跑完。完成标准：无阻断级失败项；warning 级发现人工复核后再提交。
3. 点 `Submit to dsh.so`。完成标准：页面给出进入审核队列的确认。若此处要求登录，按页面提示登录后重试（提交页是否强制登录未经验证）。
4. 维护者把 schema 合规的条目合入注册表。完成标准：`复查命令` 里的注册表记录能查到本插件。

## 提交前自查

收录门槛（逐条以提交页为准）：

- DSH 兼容性信号至少一项：`package.json` 的 `dsh` 字段 / cordis 或 `agent.cordis` 清单 / `dsh.plugin.*` 清单 / GitHub topic `dsh-plugin` 或 `dsh-pack`。本仓库靠 `package.json` 的 `dsh` 字段满足，另有 GitHub topic `dsh-plugin`。
- README 写明安装步骤；开源许可证且带 SPDX 标识符（本仓库 `Apache-2.0`）；插件 id 匹配 `^[a-z0-9]+(-[a-z0-9]+)*$`；源码可扫描；安全扫描无阻断项。
- 本项目已知 1 条 `childProcess` warning，位于 `src/zotero/desktop.ts:64`（用白名单命令打开 `zotero://` 链接，无 shell、detached），提交时按需说明。

规则原文，提交前读：

- 收录条件与提交流程：https://www.dsh.so/submit/
- 市场索引准入规则：https://www.dsh.so/news/dsh-plugin-market-index-guide/

## 不要做

- 不要为了进市场索引去改包名、补无用的 topic 或字段：索引按真实可安装条目派生，改名只会让注册表条目与 npm 包对不上。保持 `package.json` 的 `name` 与实际发布事实一致。
- 不要给 npm 包 `dsh-plugin-catalog` 提 Pull Request：它是目录站 `awesome-dsh-plugin/awesome-dsh-plugin` 的发布产物，与 dsh.so 提交入口无关。
- 不要为已在 awesome 列表里的条目重复提 Pull Request：目录站 `awesome-dsh-plugin/awesome-dsh-plugin` 靠 PR 增改 `data/plugins/<owner>__<repo>.yml`，本项目已合入（PR #16194，2026-11-17，对应文件 `data/plugins/ECHOUniverse__dsh-zoteroplugin.yml`）；它的索引只输出 npm 源条目，探测不到 npm 的结论每天重探，等重探结果。

## 复查命令

```bash
# 注册表记录：verification / security / install
curl -sS https://cdn.dsh.so/plugin/@ECHOUniverse/dsh-zoteroplugin.json | python3 -m json.tool | head -40

# 市场索引里是否已有本插件（有输出 = 已在索引）
curl -sS https://cdn.dsh.so/market/index.json | grep -o -i ECHOUniverse | head -1

# 已发布的 npm 版本
curl -sS https://registry.npmjs.org/@hanxu131/dsh-zotero | python3 -c "import json,sys;print(json.load(sys.stdin)['dist-tags']['latest'])"
```

## 本项目现状（查证于 2026-12-06，可能已过期，以复查命令为准）

- 注册表已收录：条目名 `@ECHOUniverse/dsh-zoteroplugin`，id `dsh-zoteroplugin-echouniverse`，安装验证 L5（Run tested，测的是 0.2.0），安全结论 low。详情页：https://www.dsh.so/artifact/dsh-zoteroplugin-echouniverse/
- 尚未出现在市场索引 `https://cdn.dsh.so/market/index.json`；索引构建代码不公开，单条目的判定无法本地复现。已知事实：市场页快照时间 2026-12-05（UTC），早于 v0.2.2 的发布（2026-12-06）；规则要求条目固定到精确版本（npm 已发布版本或 git commit）。据此推断是快照早于发布，但未验证。
- npm 包名 `@hanxu131/dsh-zotero` 与注册表名 `@ECHOUniverse/dsh-zoteroplugin` 不一致；市场按包名匹配安装状态，Discover 页可能显示未安装，以已安装页签为准。