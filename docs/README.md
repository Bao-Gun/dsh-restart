# docs

这个目录放描述项目的文字，不放代码。领域词表在仓库根的 `GLOSSARY.md`，不在这里。

## 命名

- **固定名**：一个项目只需要一份的——`architecture.md`、`gotchas.md`、`market.md`，以及 `adr/` 下的 `NNNN-slug.md`。不加日期。
- **日期名**：其余全部 `YYYY-MM-DD-主题.md`，日期是写的那天。
- **不在这里的**：issue 与 spec 住 `.scratch/<feature>/`（`spec.md` + `issues/NN-<slug>.md`），一次性草稿住 `.work/`（不进 git）。两处的约定分别见 `docs/agents/issue-tracker.md` 与 `AGENTS.md`。

## 新增任何文件，同批做一件事

在 `AGENTS.md` 的「目录地图」里加一行（放什么、不放什么）。加不进地图的文件，下一个人就不会知道它存在。

## 各类文档的寿命

- `architecture.md` 是**现在的事实**：系统怎么跑、必须守哪些规则。
- `adr/` 是**当时的理由**：为什么这么定、放弃过什么。规则变了就写新 ADR 并删旧的，git 留底；`architecture.md` 里指向它的那行同批改。
- `gotchas.md` 只追加不整理，整理过的坑会失真。
- 一份文档只描述一件事。发现两份在说同一件事，删一份，别维护两份。
- 文档里点过名的源文件被改，那份文档必须同批改（`.githooks/pre-commit` 会拦）。
