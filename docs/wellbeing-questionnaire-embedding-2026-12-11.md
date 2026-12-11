# 2026-12-11 休息站问卷的站内衔接

按“保留原问卷，其余沿用休息站”的要求，独立源工程已完成问卷精简与接入。本轮进一步对照 dfacm.xyz 的实际页面，将嵌入模式与主站的导航、背景、玻璃面板、内容宽度及深浅主题对齐。

主站新增 `plugin-dfacm-site-ui/templates/dfacm/wellbeing_entry.html`，训练目录、路线详情及日常题目侧栏共用“去休息一会儿 / 了解自己”入口；比赛题面不添加该入口。`returnTo` 带回原题目、训练筛选与章节锚点，源工程对返回路径进行允许范围检查。问卷与复盘仍只在明确保存后写入当前浏览器。

`plugin-dfacm-wellbeing/` 同步独立源仓库 `build/dfacm-wellbeing/` 的完整产物，包括按需加载问卷分块及 SHA-256 manifest。保留 193 份问卷源文件，公开范围仍为审阅后的 16 份；源码位于 `心理调节版块`，不在本仓库维护第二套问卷实现。

本地启动：在相邻 `心理调节版块` 源仓库执行 `npm run preview:site`，打开 `http://127.0.0.1:3335/wellbeing`。预览读取本仓库的导航、页脚、主题和共享入口，`/training` 与 `/p/P1001` 提供往返示例。该 fixture 未连接 Hydro 账号、数据库或评测服务。

本地通过导航、训练目录、起步及共享入口的 18 项测试，并通过站点构建和模板语法检查。浏览器验证问卷、主题、320–1920px、手机菜单、原题往返、存储和宿主样式；详细记录在源工程 `docs/site-integration-2026-12-11.md`。

## 生产发布

2026-12-11 14:53（北京时间）已发布至 https://dfacm.xyz/wellbeing 。批次 `/root/swpu-deploy-backups/wellbeing-embedding-20261211-6uum_ibl`，定向更新四份站点模板、完整 wellbeing addon（239 个 manifest 条目及 manifest 自身）和两份对应源码包，共 246 个目标。沿用既有激活锁、前置哈希、私有完整备份与原子替换，未全量部署主仓库其他未提交改动。

Hydro PID `209446` → `236430`；评测、sandbox 和 Caddy 保持在线且 PID 不变。addon 注册配置、顺序及 SHA-256 保持原样。构建 manifest SHA-256 为 `0583848f292e2c61566435db1b87e27d73e1c3bf65776ffc4df3d8a22d7ca2ba`。

十项服务内页面检查通过。独立审计核对全部 246 个目标的哈希与权限、源码包 1624 个清单文件及插件/模板与包内源码一致；全部 232 个 JS/CSS 路由返回 200 且响应哈希正确。初次高频逐资源探测出现 403，改为间隔请求后全部通过，没有修改生产限流配置。公网源码下载也与两份生产副本及回执一致：18,058,016 字节，SHA-256 `3c7971683ec9f8da5c39f4094a3756c3910b344a016bfaeb8625dad9c195787c`。

公开源码包补入休息站完整维护源码、问卷定义、锁文件和构建脚本。生产源仓库现为 [dfacm-wellbeing](https://github.com/11suixing11/dfacm-wellbeing)，由原 `know-yourself` 改名并保留历史；本仓库保存 addon 构建副本及四份站点模板的发布快照，完整站点层的其他本地维护基线未并入本批 Git 变更。不要以本批快照代替全新主站的完整安装材料。

私有验收、前置差异、清单、备份回执与浏览器截图位于 `qa/wellbeing-embedding-2026-12-11/`。生产登录态、认证后编辑器、真实提交和原生 PJAX 全链路仍未验收。恢复时持有相同 `activation.lock`，核对 inventory、receipt 及现有哈希，只恢复本批模板、完整插件与两个源码包，再重启 Hydro；如有后续发布先合并，避免覆盖其他维护。

## 宿主片段导航补验

在真实 Hydro 原生脚本完成初始化后复现“了解自己”只更新地址却不展开的问题：原生平滑滚动通过 `pushState` 更改路径，不触发 `hashchange`，还会丢弃 `returnTo` 等查询参数。休息站现在为模块内片段链接保留浏览器原生跳转、阻止宿主处理器接管，并显式展开对应 details。相同线上宿主中的候选回归覆盖展开、关闭后重新打开与返回参数保留。

2026-12-11 15:17（北京时间）补发到 `/root/swpu-deploy-backups/wellbeing-anchor-20261211-51g2hk32`，仍仅更新同一发布范围。Hydro PID `236430` → `237012`，其余服务及 addon 配置保持不变；十项服务内检查、246 个目标、源码清单与 232 个 JS/CSS 路由再次核对通过。

最终构建 manifest SHA-256 为 `01601a3eab6ca2ace438175b36d452a68e6b5b7ba9908666bcacb2f928fd615f`。最终公网源码下载及两份生产副本一致：18,060,582 字节，SHA-256 `4100a82dcbddbc313e3fc22b45a1d434c41341d941e2e8fb33f036389ef01023`。前文第一批哈希保留为历史。补发证据在 `qa/wellbeing-anchor-2026-12-11/`。

Git 对 `plugin-dfacm-wellbeing/` 的构建副本关闭文本换行转换，避免 Windows 原始许可文本的字节被归一化后与 manifest 不符；逐文件核对 Git 索引中的实际字节，确保仓库发布副本可直接按清单校验。

## 最终生产与仓库验证

两组匿名公网 Chrome 会话完成七组功能检查，覆盖主站外壳、16 份问卷、真实分块与评分、明确保存/刷新后主动恢复/删除、原生双主题与 320–1920px 布局、真实训练和题目往返、节点卸载恢复、返回地址校验与无 JavaScript 入口。模块内问卷展开、关闭后重开及查询参数保留已补验。

页面脚本错误、站内失败请求和网络写请求为 0。题目页第三方头像 `cn.gravatar.com` 出现三次 DNS 解析失败，切页还取消了未结束的背景图请求；这些外部和导航情况保留在原始报告。最终汇总为 `qa/wellbeing-embedding-2026-12-11/production-browser-final.json`。登录态、认证编辑器、真实提交和完整原生 PJAX 流程仍不在本次验收范围。

源仓库 `26def94` 已同步且 [CI 全部通过](https://github.com/11suixing11/dfacm-wellbeing/actions/runs/48736113140)，主仓库发布副本 `73e1230` 也已同步；Git 索引中 239 个 manifest 文件的原始字节全部匹配。主仓库 [CI](https://github.com/11suixing11/dfacm-oj/actions/runs/48736357882) 的仓库、采集器和密钥检查通过，日历已有测试 `a broken data file falls back to the last good copy and flags itself` 仍因读取 `undefined.id` 失败，改动前批次同样失败；本次没有改动或发布日历代码。
