# dsh-restart

给自己用的 DSH 插件：在 dsh web 侧栏账号菜单倒数第二行加一颗「重启」，省掉每次手停手起的五分钟。点开先跑一轮模拟启动检查（克隆 profile、起副本试跑），通过了才允许真重启——装坏的插件在重启之前就被拦下。

## 目录地图

| 路径 | 放什么 | 不放什么 |
|---|---|---|
| `src/` | 代码 | 文档、样本数据 |
| `docs/` | 说明文字 | 代码 |
| `GLOSSARY.md` | 本项目的领域词表：预检、冒烟、副本、指纹、守卫…定义与**不要用的同义词** | 通用编程概念、实现细节 |
| `docs/architecture.md` | 系统怎么跑：模块表、数据流、关键约束 | 需求、待办 |
| `docs/adr/` | 难逆转的决策：为什么这么定、放弃过什么。编号 `NNNN-slug.md` | 现状描述（那属于 `architecture.md`） |
| `docs/gotchas.md` | 踩过的坑，只追加不整理 | 通用编程常识 |
| `docs/README.md` | `docs/` 里的命名与分文件规则 | 项目说明 |
| `.superpowers/` | superpowers 的执行工作台：进度、任务简报、评审包（自动忽略，别提交） | 任何要长期留的东西 |
| `.work/` | 草稿、临时计划（不进 git） | 任何还要留下的东西 |
| `.scratch/` | issue 与 spec：一 feature 一目录，含 `spec.md` 与 `issues/NN-*.md`（进 git） | 一次性草稿（放 `.work/`） |
| `docs/agents/` | mattpocock 工程技能读的仓库配置：issue tracker、triage 标签、领域文档规则 | 需求、待办 |
| `check.sh` | 唯一的验收脚本 | —— |
| `site/` | 插件市场索引源：`index.json`（生成物）+ 图标，`.github/workflows/pages.yml` 发布 | 手改的 JSON、随手丢的图片 |
| `scripts/build-index.mjs` | 从 `package.json` + git HEAD 生成 `site/index.json` | 展示文案以外的逻辑 |

两个 agent 工具在 `src/tools/`：`dsh_restart_precheck` 只预检，`dsh_restart` 会重启并中断当前会话；判定核心与路由共用，见 `docs/architecture.md`。

## 什么时候读什么

| 你要做 | 先读 |
|---|---|
| 第一次进这个项目 | 本文件 → `README.md` → `docs/architecture.md` |
| 改某块逻辑 | `docs/architecture.md` 的模块表，按路径直接跳源码，别全库乱读 |
| 行为看着不对、像有坑 | `docs/gotchas.md` |
| 接着做某个进行中的功能 | `.scratch/<feature>/spec.md` 与 `issues/` 里那张票（进度以它为准，别重写） |
| 想不起当初为什么这么设计 | `docs/adr/` 里对应的那份 |
| 要给某个概念起名、或想知道它在本项目里叫什么 | `GLOSSARY.md` |
| 想知道怎么验收 | 本文件「命令」一节 → `check.sh` |
| 想发一版让插件市场装 | `docs/market.md` |
| 要用 to-tickets / triage / to-spec 这类技能 | `docs/agents/` 下三份配置 |

## 命令

- 安装（日常）：本机挂软链 `pnpm install && pnpm build` → `node scripts/install.mjs`（dry-run）→ 加 `--apply` → 重启 dsh web。可选 `--verify` 先在克隆副本里验证。改完代码 `pnpm build` + 点重启即可见，不用发版。见 `README.md`「装它」。
- 发版/装到别的机器：插件市场索引源 `https://bao-gun.github.io/dsh-restart/index.json` 一键装（装的是索引固定 commit，还要把包名写进 profile 的 `dsh.profile.bundles`）。与软链装法互斥，切换步骤在 `README.md`「走索引装」。
- 检查：`bash check.sh`（唯一判断对错的方式，别靠肉眼；底层是 `pnpm test`）。收尾要贴出退出码和结果行再说完成。
- 并行开发：工作树放 `.worktrees/`（已在忽略列表）。有 harness 原生 worktree 工具就用它，别手搓 `git worktree`。
- 发索引：`pnpm build` → 提交代码（含 `lib/*.js`）→ `pnpm market:index` → 再提交 `site/index.json`。顺序反了索引就指向没有产物的提交。

## 维护

- 本文件 ≤ 80 行，只当路由器。细节写进 `docs/`，这里留指针。
- 改了某个模块，同批改 `docs/architecture.md` 对应那段。
- 领域词先查 `GLOSSARY.md` 再用，别另造同义词；定了新词就同批写进去。
- 难逆转的决策写进 `docs/adr/`，`architecture.md` 只留「现在必须怎么做」并指过去。
- `.superpowers/` 只由 superpowers 自己读写：不提交、不整理、不在里面手写东西。
- `check.sh` 只准加严：删断言、加 `|| true`、改 `exit 0` 都算作弊。

## Agent skills

### Issue tracker

Issue 与 spec 以 markdown 存在 `.scratch/<feature>/`（本地 markdown 后端，不用 GitHub Issues），进 git。见 `docs/agents/issue-tracker.md`。

### Triage labels

五个规范 triage 角色沿用默认名（`needs-triage` / `needs-info` / `ready-for-agent` / `ready-for-human` / `wontfix`），本地后端下写在 issue 文件的 `Status:` 行。见 `docs/agents/triage-labels.md`。

### Domain docs

单上下文：根 `GLOSSARY.md` + `docs/adr/`，文件不存在就静默跳过。见 `docs/agents/domain.md`。
