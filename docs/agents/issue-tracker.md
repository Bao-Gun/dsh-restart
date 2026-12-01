# Issue tracker: Local Markdown

本仓库的 issue 与 spec 以 markdown 文件形式存放在 `.scratch/` 下，进 git（不忽略），换机器、换 agent 都能接着做。

## 约定

- 一个功能一个目录：`.scratch/<feature-slug>/`
- 设计稿：`.scratch/<feature-slug>/spec.md`
- 实施票：一票一文件 `.scratch/<feature-slug>/issues/<NN>-<slug>.md`，从 `01` 起编号；**不要**写成单个 tickets.md
- triage 状态写在文件靠顶部的 `Status:` 行，取值见 `docs/agents/triage-labels.md`
- 讨论与追加记录写在文件底部的 `## Comments` 标题下，只追加不改旧内容

## 技能说「发布到 issue tracker」时

在 `.scratch/<feature-slug>/` 下新建文件（目录不存在就建）。

## 技能说「取回相关票」时

直接读该路径的文件。用户通常会给出路径或票号。

## Wayfinding 操作

供 `/wayfinder` 使用。**map** 是一份文件，每张票是它的一个 **child** 文件。

- **Map**：`.scratch/<effort>/map.md`，正文含 Notes / Decisions-so-far / Fog。
- **Child ticket**：`.scratch/<effort>/issues/NN-<slug>.md`，从 `01` 起，正文写问题本身。`Type:` 行记票型（`research`/`prototype`/`grilling`/`task`）；`Status:` 行记 `claimed`/`resolved`。
- **阻塞**：顶部 `Blocked by: NN, NN` 行。列出的文件全部 `resolved` 才算解锁。
- **Frontier**：扫 `.scratch/<effort>/issues/`，取未完成、未被阻塞、未被认领的票，编号最小者胜出。
- **Claim**：动手前先把 `Status: claimed` 写进文件。
- **Resolve**：在 `## Answer` 标题下追加答案，置 `Status: resolved`，再把一条上下文指针（要点 + 链接）追加到 `map.md` 的 Decisions-so-far。

## 与 `.work/` 的分工

`.work/` 是一次性草稿，已忽略、不进 git；`.scratch/` 是要留档的 issue 与 spec，进 git。别把两者的内容混放。
