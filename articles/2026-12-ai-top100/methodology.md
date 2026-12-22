# 2026 年全球 AI 十大流量事件：采样口径、计分公式与审计记录

- **统计窗口**：`2026-01-01` 至 `2026-12-21`（北京时间）
- **采集方式**：公开只读 X/Twitter 数据接口（Top 搜索、账号时间线与单帖 `views` 逐条补全）+ 网页检索侦察 + 真实 HTTP / 浏览器原文核验
- **本仓公开数据**：
  - [`data/tweets_dehydrated.csv`](./data/tweets_dehydrated.csv)（`5,269` 条去重推文脱水元数据，无推文全文）
  - [`data/top10_final.json`](./data/top10_final.json)（Top 10 聚合明细，已去除推文全文）
  - [`data/top100_events_final.json`](./data/top100_events_final.json)（`#1–#100` 全量结构化榜单）
  - [`events-top100.csv`](./events-top100.csv) / [`events-top100.md`](./events-top100.md)

---

## 一、四维全量采样覆盖矩阵

| 采样维度 | 执行范围 | 入库贡献与验证结果 |
| :--- | :--- | :--- |
| **1. 年度高赞全网横扫** | `min_faves: 100k / 50k / 40k / 80k`（含争议低赞补充）+ 中文 `min_faves: 3000` | 锁定全站级破圈主帖（如 `@hilbertspaess` 1.76 亿、`@OpenAI` GPT-6 Astra 1.41 亿、`@AnthropicAI` Fable 5 禁令 9,361 万） |
| **2. 12 个月时间切片全扫** | `2026-01` 至 `2026-12` 每月 4 组查询（核心词 `15k`、产品/Agent `5k`、中文 `1k`、资本/诉讼/科学 `3k`） | 全年 12 个月零空白：1 月 306 帖 → 12 月 1,081 帖（详见 [`charts/02-2026-ai-timeline-heatmap.png`](./charts/02-2026-ai-timeline-heatmap.png)） |
| **3. 80+ 核心账号覆盖** | 涵盖 `OpenAI`, `sama`, `AnthropicAI`, `claudeai`, `DarioAmodei`, `GoogleDeepMind`, `demishassabis`, `GeminiApp`, `xai`, `elonmusk`, `SpaceX`, `SpaceXSI`, `bot`, `build`, `JensenHuang`, `nvidianewsroom`, `nvidia`, `AIatMeta`, `karpathy`, `deepseek_ai`, `Alibaba_Qwen`, `Kimi_Moonshot`, `Zai_org`, `MiniMax__AI`, `Kling_ai`, `steipete`, `UnitreeRobotics`, `1x_tech`, `Figure_robot`, `MistralAI` 等 | 共采集去重 2026 年独立推文 **5,269 条**，并补全中长尾高赞推文的 `views` 字段（账号状态见 [`data/account_audit.json`](./data/account_audit.json)） |
| **4. 跨赛道定向簇补采** | 29 个专题簇 + 20 组缺口补采 + 12 组红队验证补采（含白宫/总统、市场抛售、核电数据中心、政治深伪等） | 对 `#10–#20` 边界簇做收敛性补采，避免因单次查询限流造成量级扭曲 |

---

## 二、复合 X 流量计分公式与边界说明

1. **原子事件去重边界**：避免「全年品牌大杂烩桶」（如不将 Grok 1 月比基尼监管风暴与 3 月 Grok Imagine 混算，不将 Claude Computer Use、Claude Code 源码泄露与 Claude Design 混算，不将 SpaceX×xAI 合并与收购 Cursor 混算）。每条推文严格 `1:1` 归入唯一主事件，杜绝重复计数。
2. **主排序依据——事件聚合自然浏览量（Event Cluster Organic Views）**：

   $$\text{Organic Cluster Views} = \sum_{i \in \text{Top30(Event)} \setminus \text{SuspectedPromo}} \text{views}_i$$

   - 对每个事件提取去重后浏览量最高的 **30 条独立推文**（单事件内部的统计封顶，不是事件排名）；
   - **疑似推广放大流量剥离规则**：当单条推文同时满足 `favorites < 15,000` 且 `views / max(1, favorites) > 2,500` 时，标记为 `SuspectedPromo` 并从主排序自然流量中剥离，同时保留 `rawViews` 供对照（例如 `#2 Grok Bot`：自然 `506.8M` + 疑似推广 `358.9M` = 原始 `865.6M`）。
3. **交叉核验指标**：同表展示单帖峰值 Views（Peak）、聚合总互动量（`Likes + Retweets + Replies + Bookmarks + Quotes`）、独立作者数（`uniqueAuthorsTop30`）、收藏率（`Bookmarks / Favorites`）与转发率（`Retweets / Favorites`）。
4. **统计边界声明**：受限于公开检索接口的返回样本规模与采样时刻（2026-12-21），本口径代表**可公开检索到的去重主帖与头部热帖聚类流量下限**，并非 X 平台全站封闭总曝光量。

---

## 三、双独立红队「防漏网之鱼」审查与补采验证

在初选 37 项未排序候选事件池（提示词见 [`data/redteam-prompt.txt`](./data/redteam-prompt.txt)）后，由两套独立模型各自执行红队挑刺，并将全部质疑点逐一重新检索实测验证：

| 红队质疑方向 | 实测补采结果（X 公开接口） | 处理结论 |
| :--- | :--- | :--- |
| **Grok 1 月「一键脱衣/比基尼」监管风暴** | 补采拉回 88 条高赞推文，头部 30 条去重帖聚合 Views 达 **246.0M**（西班牙首相声明 `43.2M` + 多条 `15M–24M` 病毒梗帖） | **捕获重大遗漏，直接进入最终总榜 #5** |
| **特朗普涉奥巴马种族 AI 视频（2月）与 AI 耶稣图（4月）** | 分别实测 **66.2M** 与 **33.5M** | 补入 Top 100 清单，未动摇 Top 10 |
| **Apple Siri AI / WWDC（6–9月）与 Meta Muse / Glimmer 1.5** | Siri AI 实测 **24.6M**，Meta Muse 单帖最高 **3.4M** | 按实测排序处理 |
| **Google Nano Banana 3 / Gemma 4 / Genie 4 / CellGemma** | Nano Banana 3 实测 **18.2M**，Gemma 4 / Genie 4 合计 **25.0M** | 按实测排序处理 |
| **中国 Q4 模型（GLM-5.3 / Qwen4）与 OpenAI Jalapeño 芯片** | GLM-5.3 / Qwen4 实测 **28.6M**，Jalapeño 实测 **21.3M** | 按实测排序处理 |
| **拆分大杂烩桶与去主观措辞** | 拆除综合桶，并将「买量」修正为客观指标定义的「疑似推广（低互动异常高曝光）」 | **全部采纳并重构最终榜单** |

---

## 四、#11–#30 候选事件对照（为何未进 Top 10？）

第 10 名 `#10 Claude Fable 5 出口管制断网` 为 **191.72M** 自然聚合 Views，较第 11 名高出约 **53.00M**：

| 排名 | 候选事件 | 实测自然 Views | 未进 Top 10 原因 |
| :---: | :--- | ---: | :--- |
| #11 | 字节跳动 Seedance 2.0/2.5 视频大模型出海破圈 | `138.72M` | 较 #10 低 `53.00M`；高赞提示词爆帖集中于英文创作者圈 |
| #12 | OpenAI 宣布关停独立 Sora 视频 App（日烧百万美元） | `132.97M` | 互动较高（155 万+），但聚合 Views 较 #10 低 `58.75M` |
| #13 | Google DeepMind 发布 Gemini 4 Neon / Hydrogen / Argon | `130.67M` | 多版本分散发布，缺乏单帖 50M+ 级主爆点 |
| #14 | SpaceX 与 xAI 正式合并及史上最大 IPO 上市 | `125.57M` | 从「收购 Cursor」独立拆出后，AI 属性主帖聚合自然 Views 为 `125.57M` |
| #15 | 月之暗面开源 Kimi K3 与 K2.6 | `122.94M` | 较 #10 低 `68.78M`（完整数据见 `events-top100.csv`） |
| #16 | DeepSeek V4 Pro / Flash 与 DeepInfer 开源发布 | `118.44M` | 中文与开发者圈互动很高（91.6 万），受限于英文主站超级大V转发峰值 |
| #17 | OpenAI 万级并发智能体攻克「纳维-斯托克斯」千禧年难题 | `110.71M` | 单帖 `75.7M` 关注度高，但外围跟进长尾少于前十 |
| #18 | Matt Shumer 万字爆文《Something Big Is Happening》 | `100.73M` | 单帖长文占比高，独立讨论簇宽度不足 |
| #19 | 八大科技巨头联合发声紧急推进后量子密码（PQC）迁移 | `100.55M` | 专业度高但大众情绪门槛高 |
| #20 | 微软 CEO Satya Nadella X 长文《没有生态系统的前沿模型无法稳定》 | `99.74M` | 较 #10 低 `91.98M` |
| #21–#30 | Claude 桌面操控、马斯克诉 OpenAI、Anthropic 拒绝五角大楼、Qwen 3.5/4、Anthropic IPO、俄门店机器人、litellm 投毒等 | `69.64M–95.69M` | 全部收录于 [`events-top100.md`](./events-top100.md) 与 [`events-top100.csv`](./events-top100.csv) |

---

## 五、外部来源核实分级清单

结构化 HTTP 状态记录见 [`data/verified_sources.json`](./data/verified_sources.json)。

### A. HTTP 200 直读核实（2026-12-21）

- **OpenAI 官方**：[GPT-6 Astra: A new generation of intelligence](https://openai.com/index/gpt-6-astra/)；[GPT-6 Astra: The next generation in intelligence for work](https://openai.com/index/gpt-6-astra-next-generation-work/)
- **Anthropic 官方**：[Redeploying Claude Fable 5](https://www.anthropic.com/news/redeploying-fable-5)；[Understanding the acceleration in AI capabilities](https://www.anthropic.com/research/acceleration-in-ai-capabilities)
- **安全研究与海外媒体**：
  - [Cloud Security Alliance: Fable 5 Export Controls Note](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-model-export-controls-enterprise-govern/)
  - [CBS News: SpaceX to buy AI coding assistant Cursor for $60 billion](https://www.cbsnews.com/news/spacex-cursor-60-billion-ai-acquisition/)
  - [Fortune: OpenAI hires OpenClaw developer Peter Steinberger](https://fortune.com/2026/02/15/openai-openclaw-ai-agent-developer-peter-steinberg-moltbot-clawdbot-moltbook/)
  - [SiliconANGLE: OpenAI hires OpenClaw founder](https://siliconangle.com/2026/02/15/openai-hires-openclaw-founder-peter-steinberger-push-toward-autonomous-agents/)
  - [Simmons & Simmons: Grok Ofcom Investigation Analysis](https://www.simmons-simmons.com/en/publications/cmkfjc1xl0030v4tklthq0jn3/grok-ofcom-investigation)
  - [Noahpinion: Two missing pieces in the AI safety discussion](https://www.noahpinion.blog/p/two-missing-pieces-in-the-ai-safety)
  - [DEV Community: The Great Claude Code Leak of 2026](https://dev.to/varshithvhegde/the-great-claude-code-leak-of-2026-accident-incompetence-or-the-best-pr-stunt-in-ai-history-3igm)
  - [Wikipedia: GPT-6](https://en.wikipedia.org/wiki/GPT-6) / [OpenClaw](https://en.wikipedia.org/wiki/OpenClaw)
  - [KDnuggets: OpenClaw Explained](https://www.kdnuggets.com/openclaw-explained-the-free-ai-agent-tool-going-viral-already-in-2026)
  - [DeepSeek V4 Official](https://deepseek.ai/deepseek-v4) / [SemiAnalysis DeepSeek V4 Pro](https://inferencex.semianalysis.com/model/deepseek-v4)
  - [SpaceX Updates](https://www.spacex.com/updates/)
- **国内媒体**：
  - [澎湃新闻：Claude Code 源码泄露 7 小时拆解](https://www.thepaper.cn/newsDetail_forward_32869274)
  - [36氪：Claude Code 源码泄露](https://m.36kr.com/p/3746770616627968) / [OpenClaw](https://m.36kr.com/p/3730583467688197) / [一人公司与养虾热](https://m.36kr.com/p/3734311607336966) / [SpaceX 收购 Cursor](https://m.36kr.com/p/4020761977262211) / [GPT-6 Astra](https://www.36kr.com/p/4115914283910916)
  - [新华网英文：Science names AI's revolution in math 2026 Breakthrough](https://english.news.cn/20261218/fdc6af9fcacf4010a7fdff5ebd8ec900/c.html)
  - [同花顺财经：黄仁勋离职和复职之间，隔着一万亿美元的市值](https://news.10jqka.com.cn/20261124/c682125671.shtml)
  - [中财网：黄仁勋辞职复职风波](https://www.cfi.net.cn/p20261219000042.html)
  - [果壳网：OpenAI 发布 GPT-6 Astra](https://www.guokr.com/article/470120/)
  - [网易科技：GPT-6.3 Astra 解读](https://www.163.com/dy/article/LE6ESQRK0514R9P4.html?clickfrom=w_tech)
  - [钛媒体：Edge AI Daily 早报](https://www.tmtpost.com/8166048.html)
  - [腾讯云开发者社区：Claude Code 源码泄露](https://cloud.tencent.com/developer/article/2648895)

### B. 真实浏览器全文补读核实（2026-12-22，因版权不公开原文全文）

- [VentureBeat：Anthropic is bringing back Claude Fable 5 globally](https://venturebeat.com/technology/anthropic-is-bringing-back-claude-fable-5-globally-after-us-lifts-export-control-order-where-can-enterprises-access-it)（`22,020` 字符，2026-07-01）
- [Time：Spain Orders Criminal Investigation Into X, Meta, and TikTok](https://time.com/7379272/spain-x-elon-musk-grok-ai-meta-tiktok-investigation-sexualized-deepfakes-children/)（`7,771` 字符，2026-02-18）
- [Ofcom：Ofcom launches investigation into X over Grok sexualised imagery](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-launches-investigation-into-x-over-grok-sexualised-imagery)（`9,105` 字符，2026-01-12 发布 / 01-15 更新；已修正此前截断的旧 404 链接）
- [Ouest-France：DeepMind 研究员 Neel Nanda 辞职与行业警示](https://www.ouest-france.fr/high-tech/intelligence-artificielle/il-faut-ralentir-le-developpement-de-lia-ce-chercheur-de-google-deepmind-demissionne-et-alerte-sur-les-risques-du-secteur-a92f3410-fb94-11f1-a606-fb5dc38b9a4b)（`9,080` 字符，2026-12-19）
- [SpaceX Super Intelligence 官方新闻归档（原 `x.ai/news`）](https://spacexsi.com/news)（完整 2026 时间线；确认无独立 Grok Imagine 博文）
- [TheTechHacker：Nvidia Reinstates Jensen Huang as CEO](https://thetechhacker.com/news/nvidia-reinstates-jensen-huang-ceo/)（`7,785` 字符，2026-11-23）

### C. 待核实或仅作背景对照

- `https://www.theguardian.com/science/2026/sep/08/openai-claims-to-have-solved-navier-stokes-millennium-prize-problem`（`HTTP 403`，仅延伸背景）
- `https://grokipedia.com/page/xAI_Acceptable_Use_Policy`（`HTTP 200`，社区维基整理，与当事方 X 原帖交叉印证）

---

## 六、本仓校验记录

- **脱水推文元数据行数**：`5,269` 条（[`data/tweets_dehydrated.csv`](./data/tweets_dehydrated.csv)，不含推文全文）
- **榜单事件总数**：`10 + 90 = 100` 桩（`#1–#100`）
- **CSV 精确行数**：`101` 行（1 行表头 + `100` 行去重数据，UTF-8 BOM）
- **成图尺寸（`750px` 宽移动端浅色三色版）**：
  - `charts/01-top10-views-bar.png`：`750×2037`
  - `charts/02-2026-ai-timeline-heatmap.png`：`750×1690`
  - `charts/03-top10-engagement-matrix.png`：`750×1457`
  - `charts/04-tech-category-breakdown.png`：`750×1428`
