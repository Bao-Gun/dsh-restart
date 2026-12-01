# .scratch/

本仓库的 issue tracker。一个功能一个目录，**进 git**。

```
.scratch/<feature-slug>/
├── spec.md                 设计稿
└── issues/
    ├── 01-<slug>.md        实施票，从 01 起编号
    └── 02-<slug>.md
```

每张票顶部写 `Status:`（取值见 `docs/agents/triage-labels.md`），讨论追加到文件底部的 `## Comments`。

完整约定见 [`docs/agents/issue-tracker.md`](../docs/agents/issue-tracker.md)。

一次性草稿不要放这里，放 `.work/`（已忽略）。
