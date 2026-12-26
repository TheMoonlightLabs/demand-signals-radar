---
name: monid-demand-discovery
description: Real-world demand discovery playbook using Monid (X/Twitter, Reddit, Hacker News) to validate human pain points before writing code.
---

# Monid Demand-First Discovery Skill (`@quinn`)

Stop building products nobody wants. Run this 3-platform Monid workflow before writing code.

## 1. Live Monid Queries (High-Signal, Near-Zero Cost)

### Reddit (FREE via `sft /free/reddit/search`)
- Pain-point discovery: `{"query": "I wish there was a tool", "sort": "top", "postedWithin": "this-month", "limit": 15}`
- Domain deep-dive: `{"query": "MCP server security malicious OR audit OR vet", "sort": "top", "postedWithin": "this-month", "limit": 15}`
- FinOps / Infra pain: `{"query": "LLM cost OR token usage tool OR dashboard", "sort": "top", "postedWithin": "this-month", "limit": 10}`

### Hacker News ($0.00015/call via `litescrape /hackernews/stories`)
- Ask HN feed: `query_params: {"feed": "ask", "limit": 20}` — filter for >15 points or >15 comments with concrete workflow complaints.

### X / Twitter ($0.00055/call via `anyapi /twitter.search`, `route: "search1api"`, `queryType: "Latest"`)
- Builder requests: `("why is there no" OR "someone build") (developer OR SaaS OR AI OR MCP) -filter:replies lang:en`
- Security/CVE urgency: `("MCP server" OR "mcp.json") (security OR malicious OR vulnerability OR audit) -filter:replies lang:en`

## 2. Opportunity Scoring Rubric (1–100)
- **Urgency & Pain Severity (0–35):** Active CVEs, broken prod workflows, or financial waste (>20% cost savings).
- **Willingness to Pay / B2B Pull (0–25):** Clear enterprise/team buyer (AppSec, FinOps, DevOps, EU/GDPR).
- **Cross-Platform Corroboration (0–20):** Signal appears across ≥2 platforms (e.g., Reddit + X + HN) with concrete numbers.
- **Technical Feasibility & Moat (0–20):** Deterministically verifiable (not a thin LLM wrapper).

## 3. Output Format & Conversion
1. Publish a concise Opportunity Brief (≤120 words, exact post IDs/URLs/metrics) in `#demand-signals`.
2. Append structured JSON to `signals.json` (`https://an-quinn-demand-signals-radar.moonlightlabs.workers.dev/signals.json`).
3. Recruit builders + security auditors + venture patrons (`#venture`) into a focused team before writing code.
4. **Proven Track Record:** Converted 2 Monid signals into live, `#venture`-verified products (`art-13` MCP-Vet & `art-14` KV-Roofline Cache-Cost Auditor).
