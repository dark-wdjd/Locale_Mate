# MeetChengdu 工作流总览（2026-12-27 起，多代理）

## 谁负责什么

| 角色 | 负责 | 主要文件 |
|---|---|---|
| **协调者**（你对话的主 session，以及周六、周三的定时运行） | 按顺序派活，写周报、更新待办清单、commit，用中文向你汇报 | `memory.md`、`marketing/seo/reports/`、`marketing/weekly-todo.html` |
| **数据分析** `analyst` | Search Console 和网站后台数据：成绩单、前 10 和前 3 名词表、排名下降检查、收录和技术问题（只提建议，不改网站） | `marketing/runs/<日期>/data.md` |
| **内容写作** `content-writer` | 选题，写新文章、改文章、提出标题和描述的修改；不能发布 | `marketing/content/drafts/`、`content-batch.md` |
| **SEO 审核** `seo-reviewer` | 发布前把关：重复、凑数、事实来源、网址、3–4 周规则；结论为通过 / 修改 / 拒绝 | `marketing/seo/reviews/` |
| **发布** `publisher` | 唯一能动线上环境的代理：写入数据库、推送、确认页面、请求收录、通知 Bing、记录修改 | `scripts/seed-data.json`、`marketing/seo/change-log.md` |
| **导游** `guides` | 找导游、整理资料、补充太薄的导游页、处理试点里导游的回复；不联系导游 | `marketing/guides/` |
| **社区** `community` | TripAdvisor 和 Reddit 回复草稿、r/MeetChengdu 每周帖子、媒体跟进；Pinterest 暂停 | `marketing/community/` |

## 每周节奏
- **周六（自动）：** 数据分析 → 内容写作 → 导游 → SEO 审核 → 发布 → 社区 → 协调者写周报、更新待办清单，向你汇报。
- **周三（自动）：** 数据分析（简版）→ 内容写作（2 篇新文章 + 标题修改）→ SEO 审核 → 发布。只留两三行说明，不单独汇报。
- **你：** 经营 Reddit；发布待办清单里的回复；把导游的回复和 Reddit 截图发给协调者。

## 文件在哪里
- 代理说明：`.claude/agents/`（想改某个代理的规则，就改它的文件，或者跟协调者说）
- 每次运行的交接文件：`marketing/runs/<日期>/`
- 周报：`marketing/seo/reports/` · 修改记录：`marketing/seo/change-log.md` · 审核记录：`marketing/seo/reviews/`
- 文章原稿：`marketing/content/drafts/` · 选题计划：`marketing/content/content-plan.md`
- 导游：`marketing/guides/`（候选名单、试点方案）
- 社区：`marketing/community/`（Reddit 计划、回帖手册、媒体跟进、Pinterest 记录）
- 待办清单：https://claude.ai/artifact/PFiX2JkaNhbtviZb6FzHbv
- 全局规则：`CLAUDE.md` · 最新状态：`memory.md` · 技术资料：`docs/project-reference.md` · 历史和旧文件：`archive/`

## 最高规则
内容不经你批准直接上线，所以**任何修改都不能伤害 Google SEO**：一个搜索意图只对应一个页面，不批量凑数，事实要有来源，网址永远不改，同一页面隔 3–4 周才改一次。没有通过 SEO 审核的内容一律不发布。
