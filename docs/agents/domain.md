# Domain Docs

工程类技能在探索本仓库时，应按这里的规定消费领域文档。

## 探索之前先读

- 仓库根目录的 **`GLOSSARY.md`**；若存在 **`GLOSSARY-MAP.md`**，则按它指向的每个上下文的 `GLOSSARY.md` 分别读（本仓库目前是单上下文，见下）。
- **`docs/adr/`**：读与你要动的区域相关的 ADR。

两份都在用了。

- `GLOSSARY.md` 收本项目的领域词（预检、冒烟、副本、基线、指纹、守卫、helper、判定回来、请求门、索引源、发布提交、菜单行），每条带 `_Avoid_` 列出不要用的同义词。
- `docs/adr/` 记难逆转的决策与放弃过的选项；`docs/architecture.md` 的「关键约束」只留规则并指过来。

新增条目用 `/domain-modeling`（经 `/grill-with-docs`、`/improve-codebase-architecture` 到达），格式见该技能的 `GLOSSARY-FORMAT.md` 与 `ADR-FORMAT.md`。

## 文件结构

本仓库是**单上下文**：

```
/
├── GLOSSARY.md
├── docs/adr/            ← 0001…0007
└── src/
```

只有出现 `GLOSSARY-MAP.md` 时才转多上下文布局（根 map + 各 `src/<context>/GLOSSARY.md` 与 `src/<context>/docs/adr/`）。当前 `pnpm-workspace.yaml` 只有 `allowBuilds`、无 `packages/*`，不构成多包仓库。

## 用 glossary 的词汇

输出里出现领域概念时（issue 标题、重构提案、假设、测试名），用 `GLOSSARY.md` 定义的说法，不要漂移到它明确回避的同义词。

需要的概念还没进 glossary，本身就是信号：要么你在发明项目不用的语言（重新考虑），要么确有缺口（记下来交给 `/domain-modeling`）。

## ADR 冲突要明说

输出与既有 ADR 相抵触时，显式点出来，不要悄悄覆盖：

> _与 ADR-0007（event-sourced orders）冲突，但值得重开，因为……_

## 与 `docs/architecture.md` 的关系

`docs/architecture.md` 是本仓库既有的「系统怎么跑」文档，ADR 记的是**当时为什么这么定**，两者不互相替代；新结论仍按 `AGENTS.md` 的维护规则搬进 `docs/architecture.md`。
