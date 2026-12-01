# Triage Labels

各技能用五个规范 triage 角色说话，本文件把角色映射到本仓库实际使用的标签串。

| 角色（mattpocock/skills） | 本仓库的标签串 | 含义 |
| --- | --- | --- |
| `needs-triage` | `needs-triage` | 维护者需要先评估 |
| `needs-info` | `needs-info` | 等报告人补充信息 |
| `ready-for-agent` | `ready-for-agent` | 规格完整，可交给 AFK agent |
| `ready-for-human` | `ready-for-human` | 需要人来实现 |
| `wontfix` | `wontfix` | 不处理 |

本仓库用本地 markdown 后端（见 `issue-tracker.md`），所以这些值不需要在 GitHub 上建标签，直接写进 issue 文件的 `Status:` 行即可。

技能里提到某个角色（例如「打上 AFK-ready 标签」）时，用上表右列对应的字符串。
