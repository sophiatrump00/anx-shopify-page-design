# AGENTS.md — SuntNeew Shopify Theme Repository Guardrails

**Mandatory First Action for All AI Coding Agents:**
Before editing any file, creating/switching Git branches, merging, pushing, or running Shopify CLI commands in this repository, you **MUST read the opening rules in [`README.md`](./README.md)** (`# SuntNeew Shopify 主题仓库 — 美欧双站分支、标签与 AI 协作规范`).

## Non-Negotiable Rules

1. **Strict Store Isolation (US vs. EU)**:
   - `main` = **US Store (`SuntNeew`, `01dng7-ki.myshopify.com`, `USD`)** Shopify–GitHub live sync branch. NEVER rename or delete `main`, and NEVER merge EU changes into `main`.
   - `eu-main` = **EU Unified Store (`Suntneew_EU`, `bxm1dg-wx.myshopify.com`, `eu.suntneew.com`, `EUR`)** Shopify–GitHub live sync branch.
2. **Single EU Branch + Country Launch Tags**:
   - Germany (DE), English (EN), Spain (ES), and other EU markets share **one unified Shopify store** using Translate & Adapt and `locales/*.json`. Do **NOT** create separate long-lived `de` or `es` branches unless a completely separate Shopify store is created.
   - Mark country/market milestones with annotated tags: `eu/init-YYYYMMDD`, `eu/de-launch-YYYYMM`, `eu/es-launch-YYYYMM`, and US baselines with `us/baseline-YYYYMMDD` / `us/release-YYYYMMDD`.
3. **No Cross-Store Branch Merges**:
   - NEVER run `git merge` between `main` and `eu-main`. Never leak US shipping timelines, USD prices, Shogun legacy entries, or US GA4/Clarity/GMC IDs into `eu-main` (or vice versa). Only use carefully reviewed `git cherry-pick` for store-agnostic UI fixes if explicitly needed.
4. **Protect Dirty Workspaces with `git worktree`**:
   - Always check `git status -sb` and `git branch --show-current` first. Never switch branches inside a dirty working tree; use `git worktree add` from `origin/main` or `origin/eu-main` for isolated parallel work.
5. **Validate & Never Auto-Publish**:
   - Run theme checks (`npm test`, `npm run check:structure`, `npm run check:theme`) before pushing. Never publish a live theme automatically without preview verification and explicit user approval.
6. **No Artificial 50 MB Total-Repo Cap on `eu-main` (Updated 2026-12-04)**:
   - `eu-main` is already connected and synced live to `bxm1dg-wx.myshopify.com` (Theme `191191122069`). Subsequent GitHub pushes sync incrementally like US `main` — do NOT artificially restrict or fail builds/commits based on a 50 MB total repository size limit. Only respect Shopify's 20 MB per-file limit (keep >20 MB videos/PDFs/3D models in EU Shopify Files).
