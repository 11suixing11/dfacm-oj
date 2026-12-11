# d&f 选手休息站 · Hydro addon

插件注册 `/wellbeing`、构建时列出的固定浏览器资源及原生导航入口。共用现有休息站界面，增加默认收起的问卷区。无需登录，不新增账号、数据库、统计或内容提交接口。

## 构建与预览

```powershell
npm ci
npm run package:hydro
npm run test:hydro
npm run preview:hydro
```

`build/dfacm-wellbeing/` 包含入口 `index.js`、模板、React 浏览器资源、按需加载的问卷分块、第三方许可和 SHA-256 manifest。问卷展开和选择时才加载相应资源；发布须复制整个产物目录，不能只替换 `station.js`。服务器复用 Hydro 5，无需安装 Next.js 或本仓库的 npm 依赖。

浏览器要求支持 ES2022 和 ES modules。当前 fixture 验证构建与挂载，不代表真实 Hydro 验收。`/wellbeing?questionnaire=animal-personality#questionnaires` 可直接打开对应公开问卷。

## 主站页面衔接

模板使用 `layout/basic.html` 与主站的 `row / columns` 内容容器。嵌入模式复用 Hydro 导航、账号入口、页脚、背景及 `--df-*` 主题变量，省去独立站点的品牌头尾；原风景与休息工具共用同一实现。模块内提供分区导航，问卷仍为可选内容。

`returnTo` 接受站内题目、训练、工作台、错题、评测和 AI 实践路径，并保留域前缀、查询参数与锚点；外站或不支持的路径回退到训练目录。没有显式参数时可使用同源来源页，不保存访问历史。主站 `plugin-dfacm-site-ui/templates/dfacm/wellbeing_entry.html` 提供共享入口，在训练目录、路线详情和日常题目侧栏使用；比赛题面不增加该入口。启用 JavaScript 时带上当前章节和筛选，无 JavaScript 时保留模板生成的返回路径。

在 [dfacm-wellbeing 源仓库](https://github.com/11suixing11/dfacm-wellbeing) 运行 `npm run preview:site`，打开 `http://127.0.0.1:3335/wellbeing`，可查看直接使用主站模板的本地嵌入效果。它是本地 fixture，未运行 Hydro 后端；生产状态及验收见源仓库 `docs/site-integration-2026-12-11.md`。独立 Next.js 预览继续使用 3333 端口。

## 数据

- 原复盘使用 `dfacm:wellbeing:reflections:v1`，声音使用 `dfacm:wellbeing:sound-mix:v1`，保持原协议。
- 问卷使用 `dfacm:wellbeing:questionnaires:v1`，只有明确点击保存才写入当前浏览器，每份保留最近一次保存；可恢复与删除。
- 支持主动读取同源 `know-yourself:v3` 中的有效回答，不改原数据。跨域、跨端口和云端摘要无法自动迁入。
- 本机记录是明文，同源脚本和共享浏览器的其他使用者可能读取；没有账号隔离、跨设备同步或自动公开。

## 安装与回退

1. 保存当前 addon 完整版本及配置，在隔离 Hydro 5 实例安装新产物并核对 manifest。
2. 沿用实例现有 addon 注册方式追加绝对目录，不覆盖既有配置或插件顺序。
3. 检查游客、登录态、深浅主题、320px 手机、问卷结果与本机保存、分块资源，以及 PJAX 离开和返回。
4. 按主站当前部署流程发布。回退恢复此前完整目录；移除插件注册不会清除浏览器本机记录。

主站入口为 https://dfacm.xyz/wellbeing 。每次发布需验证新增问卷和分块资源，旧版休息工具的验收记录不能替代当前构建的检查。
