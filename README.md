# SuntNeew Shopify 主题仓库 — 美欧双站分支、标签与 AI 协作规范

> [!IMPORTANT]
> **所有 AI 编程助手（Codex / Antigravity / Claude Code / Cursor / Copilot 等）与开发者必读：**
> 在修改任何主题代码、创建或切换分支、执行 `git merge` / `git push` 或同步 Shopify 之前，**必须先完整阅读本开篇规范与同目录 [`AGENTS.md`](./AGENTS.md)**，严格按当前任务所属站点（美国站 vs 欧洲站）隔离操作。

---

## 1. 规则的作用（为什么这样设计）

1. **保护美国站线上同步不断链**：美国站（`01dng7-ki.myshopify.com`）线上主题已直接通过 Shopify–GitHub 集成绑定 `main`。保留 `main` 不改名且严禁混入欧站代码，避免德语/西班牙语、欧元含税标价、欧盟 VAT/Impressum 或欧洲仓时效内容污染美国线上店铺。
2. **欧洲单店多语言统一维护**：欧洲零售站 `Suntneew_EU`（`bxm1dg-wx.myshopify.com`，目标域名 `eu.suntneew.com`）是 **1 个统一的欧洲 Shopify 店铺**，德国（DE）、英语（EN）、西班牙（ES）等国家与语言通过 Shopify **Translate & Adapt** 及 `locales/*.json` 管理，因此只需维护 **1 条长期欧洲主分支 `eu-main`**。切勿按国家拆出多条长期代码分支（否则一次页面改版需多套重复维护）；仅在未来为某个国家新开**完全独立的 Shopify 店铺**时，才单独拆分主分支。
3. **版本可追溯、可随时回滚**：通过规范化的带注释 Git Tag（`us/*`、`eu/*`）永久定格美国站基线，以及德国、西班牙等欧洲各市场的重要上线节点。

---

## 2. 分支与标签硬性规范（Branch & Tag Map）

| Git 对象 | 名称规范 | 绑定店铺 / 币种 | 核心作用与硬性边界 |
| :--- | :--- | :--- | :--- |
| **长期主分支** | `main` | 美国站 `SuntNeew`（`01dng7-ki.myshopify.com`，`USD`） | **仅用于美国站 Shopify–GitHub 实时同步**；严禁改名、删除或合入任何欧站改动。 |
| **长期主分支** | `eu-main` | 欧洲站 `Suntneew_EU`（`bxm1dg-wx.myshopify.com`，`eu.suntneew.com`，`EUR`） | **仅用于欧洲站 Shopify–GitHub 实时同步**；德/英/西等欧洲多语言共用同一套主题代码。 |
| **Annotated Tag** | `us/baseline-YYYYMMDD`<br>`us/release-YYYYMMDD` | 美国站 | 定格美国站里程碑快照（首个基线标签：`us/baseline-20261201`，记录分出欧站前的美国线上基线）。 |
| **Annotated Tag** | `eu/init-YYYYMMDD` | 欧洲站 | 定格欧洲站初始化起点（首个起点标签：`eu/init-20261201`，从美站基线干净切出）。 |
| **Annotated Tag** | `eu/<country>-launch-YYYYMM` | 欧洲各国 / 语言节点 | 记录德国、西班牙等市场或语言上线节点（例如：`eu/de-launch-202612`、`eu/es-launch-202701`）。 |

---

## 3. AI 编程强制守则（AI Coding Guardrails）

1. **先确认当前分支与目标店铺**：开工前必须执行 `git branch --show-current`，明确任务属于美国站（基于 `origin/main`）还是欧洲站（基于 `origin/eu-main`），严禁跨站提交。
2. **严禁跨站整分支合并**：禁止在 `main` 与 `eu-main` 之间互相执行 `git merge`；严禁把美区配送承诺、Shogun 残留、USD 标价、美区 GA4/Clarity/GMC 带入 `eu-main`，反之亦然。若确需复用单个无站点耦合的前端组件，仅允许逐文件核验后精准 `git cherry-pick`。
3. **并行开发使用 `git worktree`**：严禁在存在未提交修改的主工作区随意切换分支；美欧并行开发应基于 `origin/main` 或 `origin/eu-main` 新建独立 `git worktree`。
4. **重要上线节点必须打 Annotated Tag 并推送**：发版或各国上线时使用 `git tag -a <tag> -m "<说明>"` 与 `git push origin <tag>`，并在提交说明或本文件注明对应站点/国家。
5. **不自动发布线上主题**：推送至 `main` / `eu-main` 前必须通过本地/CI 检查（`npm test`、`npm run check:structure`、`npm run check:theme`）；先在对应 Shopify 后台预览通过后再由人工或明确授权发布。
6. **`eu-main` 已解除 50 MB 整包体积限制（2026-12-04）**：`eu-main` 已完成与 `bxm1dg-wx.myshopify.com`（Theme `191191122069`）的首次 GitHub 绑定与正式上线，后续常规推送均走 Shopify 增量同步（与美国站 `main` 一致）。AI 与开发者不得再以 50 MB 整库上限限制或拦截 `eu-main` 提交与同步；仅需遵守单文件 ≤ 20 MB 的 Shopify 平台上限（>20 MB 视频/PDF/3D 模型仍优先存放 EU Shopify Files）。

---

## 历史版本记录：SuntNeew Impact homepage history

This repository is the source of truth for SuntNeew Shopify homepage work. Shopify-connected branches must keep a valid Shopify theme structure at the repository root.

## Deployment rule

- `main` = current Shopify-sync candidate (currently `impact-0811-004`).
- Each historical version lives on an `archive/*` branch with its theme files at the branch root.
- Do not push homepage files directly to Shopify with the CLI after the GitHub connection is created. Commit and push to the appropriate branch instead.
- Shopify Theme Editor changes are automatically committed back to the connected branch; avoid editing the same file simultaneously in Shopify and GitHub.
- Only connect a branch after it has been checked locally with `shopify theme check`.

## Version map

### impact-0810 — Archived concept

- Date: 2026-08-10
- Branch: `archive/impact-0810`
- Summary: First custom dark homepage exploration. Includes a dual-path hero, four use paths, RV and jump-starter proof panels, a home-energy clearance concept, FAQ, and POWER ON closing.
- Decision note: Superseded: four-path structure duplicated RV entry points and home energy positioning was too B2B/clearance-led.

### impact-0811-001 — Archived concept

- Date: 2026-08-11
- Branch: `archive/impact-0811-001`
- Summary: Moved to a light system with native Impact three-slide hero and added home energy as a third product line.
- Decision note: Superseded by later refinement; preserves the initial light-system direction.

### impact-0811-002 — Archived concept

- Date: 2026-08-11
- Branch: `archive/impact-0811-002`
- Summary: Refined light visual direction, home-energy presentation, and native Impact slideshow structure.
- Decision note: Superseded by 0811-003 and 0811-004 content revisions.

### impact-0811-003 — Archived concept

- Date: 2026-08-11
- Branch: `archive/impact-0811-003`
- Summary: Light visual system with selection and evidence modules added for decision support.
- Decision note: Superseded: the chooser and generic evidence modules did not communicate products or real customer scenarios clearly.

### impact-0811-004 — Current working candidate

- Date: 2026-08-12
- Branch: `main`
- Summary: Three real power scenarios: RV Batteries, Jump Starters, and Home Energy Storage. Uses native Impact hero slides, scene-to-product paths, product/fit proof, FAQ, and a light system with dark scenario cards.
- Decision note: Current candidate. Keep as GitHub-connected Shopify theme branch after initial connection.

## Current page structure (`impact-0811-004`)

1. Native Impact slideshow: RV Batteries → Jump Starters → Home Energy Storage
2. Compact support strip
3. Three scenario cards: RV / vehicle emergency / home energy
4. RV fit and power proof
5. Jump starter vehicle-readiness proof
6. Home energy capacity and configuration panel
7. FAQ and support

## Guardrails

- Never publish a theme only because it is in `main`; preview and approve it in Shopify first.
- Home-energy products are configured for direct online purchase. Keep the quantity/Buy it now path enabled, while separately verifying delivery, VAT, support, packaging and product-publication gates before Germany launch.
- Historical branches are snapshots, not deployment candidates.
