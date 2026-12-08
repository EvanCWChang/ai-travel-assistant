# AI Travel Assistant · AI 旅遊助手

**把旅行需求、訂單和交通資訊整理成可查核的每日行程。**

**Turn travel plans and bookings into a practical, verifiable itinerary.**

[繁體中文](#繁體中文) · [English](#english) · [SKILL.md](./skills/ai-travel-assistant/SKILL.md) · [Download ZIP](https://github.com/EvanCWChang/ai-travel-assistant/archive/refs/heads/main.zip)

## 繁體中文

一個適用於自由行、跨城移動和既有行程健檢的 Agent Skill。可從目的地、交通與住宿連結、訂單截圖或初步需求開始。

**第一次用？** 先開啟 [新手快速開始](./skills/ai-travel-assistant/references/beginner-quickstart.md)。有 AI 聊天工具就能複製範例指令；明天搭機時，也可以直接手填速查頁。

### 一、情境入口

[安裝 Skill](#二安裝方式)後，可選一個情境開始。

| 使用情境 | 範例指令 |
|---|---|
| **行程規劃** | 「幫我排京都兩天，兩人每天最多 ¥12,000，不含住宿。第一天 13:00 到京都站，希望少走路。」 |
| **方案比對** | 「比較住車站附近和市區兩個方案。把住宿、交通、行李寄放和來回時間一起算。」 |
| **預算分析** | 「幫我把這份花費拆成每人、全團、已確定與估算，並列出目前還沒算進去的費用。」 |
| **轉乘健檢** | 「上段列車 16:30 到站，下一班車 17:00 從另一個車站出發。請查步行、報到截止和錯過後的備案。」 |
| **出發前準備** | 「幫我排好要先確認的訂位、最後入場、行李和無障礙事項。」 |
| **明天要搭機** | 「這是我的去回程航班和出發地。請先做一頁搭機速查，列出何時出門、航廈、主備路線與切換時間，標出還要核對的事項。」 |

以上情境都可直接用自然語言提出。

### 二、安裝方式

1. 下載或 clone 這個 repo，找到 [`skills/ai-travel-assistant/`](./skills/ai-travel-assistant/)。
2. **Codex**：把整個資料夾複製到專案的 `.agents/skills/` 或個人的 `~/.agents/skills/`，用 `$ai-travel-assistant` 啟用。 [Codex Skill 指南](https://developers.openai.com/codex/skills)
3. **Claude Code**：把整個資料夾複製到專案的 `.claude/skills/` 或個人的 `~/.claude/skills/`，用 `/ai-travel-assistant` 啟用。 [Claude Code Skill 指南](https://code.claude.com/docs/en/skills)
4. **其他 LLM 或自訂 Agent**：將 [SKILL.md](./skills/ai-travel-assistant/SKILL.md) 貼到指令欄，需要模板和案例時附上 `references/`。無法瀏覽時，貼上已去識別的班次、訂單或截圖。

### 三、流程示意

<details>
<summary><strong>展開流程</strong></summary>

```mermaid
flowchart TD
    A["提供目的地、交通訂單、截圖或草稿"] --> B["確認日期、人數、預算與固定時段"]
    B --> C["區分必去項目、偏好與可取捨事項"]
    C --> D["整理班次、開放時間、費用與路線證據"]
    D --> E{"關鍵資訊足夠嗎？"}
    E -->|可安排| F["安排每日路線、轉乘與全團預算"]
    E -->|仍有缺口| G["標出缺口，給有條件的方案及查核清單"]
    F --> H["交付行程、備案及優先確認事項"]
    G --> H
    H --> I["取得新資料後更新班次、費用或路線"]
```

</details>

### 四、輸出內容

1. **行程判斷**　列出可排、有條件或需改排的方案與理由。
2. **條件比對**　列出固定時段、步行與無障礙需求，以及符合、可取捨或待確認事項。
3. **費用分析**　分列每人與全團、原幣與換算金額、已知與估算；另外列出未計費用。
4. **下一步驟**　列出關鍵轉乘、最後入場、必查預訂和可替換的備案。

### 五、使用範圍

#### 支援項目

- **輸入資料**：目的地、交通或住宿連結、去識別截圖、行程草稿與費用。
- **私人規劃**：逐日行程、路線比較、預算、轉乘及出發前檢查。
- **個人條件**：依日期、步行量、行李、無障礙及固定預訂調整。

#### 不支援項目

- **對外操作**：不代訂票、聯絡業者、取消訂單、付款或承諾交易。
- **正式判定**：不提供入境資格、醫療或保險理賠的正式結論。
- **即時保證**：不保證班次、票價、天候、營業狀態或無障礙設備可用。

網頁與圖像讀取取決於宿主 Agent。離線 CLI 與本機模型模式的資料處理見 [使用範圍](./TERMS.md)。

### 六、範例模板

- [搭機速查與行前清單](./skills/ai-travel-assistant/references/airport-day.md)
- [去回程與四種突發情境範例](./skills/ai-travel-assistant/references/example-airport-day.md)

- [旅遊需求與方案比對模板](./skills/ai-travel-assistant/references/templates.md)
- [路線與全團預算主案例](./skills/ai-travel-assistant/references/example-budget.md)
- [抵達日與跨站轉乘案例](./skills/ai-travel-assistant/references/example-workflows.md)

若想離線試跑，使用 Node.js 22 以上，在 repo 根目錄執行 `node travel.mjs demo`；檢查自己的 JSON 行程用 `node travel.mjs check <file.json>`。本機 Ollama 的 `generate` 用法與欄位規格見 [CLI 格式契約](./docs/agent-contract.md)。

## English

One agent skill for independent trips, multi-city routes, and itinerary reviews. Start with a destination, a booking link, a screenshot, or your initial preferences.

**First time here?** Start with the [beginner quickstart](./skills/ai-travel-assistant/references/beginner-quickstart.md). Use its copy-ready prompt in an AI chat or fill out the airport card by hand.

### 1. Use cases

[Install the skill](#2-installation-guide), then start with a prompt below.

| Use case | Example prompt |
|---|---|
| **Trip planning** | “Plan two days in Kyoto for two people under ¥12,000 per day excluding lodging. We arrive at 13:00 and prefer less walking.” |
| **Option comparison** | “Compare the station area and downtown. Include lodging, transport, luggage storage, and door-to-door time.” |
| **Budget analysis** | “Separate per-person and group expenses, confirmed and estimated costs, and items still missing.” |
| **Transfer review** | “My train arrives at 16:30 and the next service departs from another station at 17:00. Check the transfer, boarding cutoff, and fallback.” |
| **Departure preparation** | “Prioritize the bookings, last entries, baggage and accessibility details I should verify.” |
| **Flying tomorrow** | “Make a one-page airport card first: when to leave, which terminal, how to get there, when to switch plans, and what still needs verification.” |

Each prompt uses the same skill. Ask in plain language.

### 2. Installation guide

1. Download or clone the repo and locate [`skills/ai-travel-assistant/`](./skills/ai-travel-assistant/).
2. **Codex:** copy the entire folder into your project’s `.agents/skills/` or `~/.agents/skills/`. Invoke `$ai-travel-assistant`. [Codex skill guide](https://developers.openai.com/codex/skills)
3. **Claude Code:** copy it into `.claude/skills/` or `~/.claude/skills/`. Invoke `/ai-travel-assistant`. [Claude Code skill guide](https://code.claude.com/docs/en/skills)
4. **Other agents:** provide [SKILL.md](./skills/ai-travel-assistant/SKILL.md) and attach `references/` when helpful. If browsing is unavailable, paste redacted booking or schedule details.

### 3. Workflow diagram

<details>
<summary><strong>Expand workflow</strong></summary>

```mermaid
flowchart TD
    A["Share a destination, booking, screenshot, or draft"] --> B["Confirm dates, party, budget, and fixed times"]
    B --> C["Separate must-dos, preferences, and trade-offs"]
    C --> D["Gather schedules, opening hours, costs, and routing evidence"]
    D --> E{"Are the critical facts available?"}
    E -->|Sufficient| F["Build daily routes, transfers, and group costs"]
    E -->|Gaps remain| G["Flag gaps and make uncertain legs conditional"]
    F --> H["Deliver the itinerary, fallbacks, and top checks"]
    G --> H
    H --> I["Update the route as evidence arrives"]
```

</details>

### 4. Report outputs

1. **Itinerary verdict** — Feasible, conditional, or needs revision, with the main reasons.
2. **Fit check** — Fixed bookings, walking limits, accessibility, and unresolved requirements.
3. **Cost brief** — Per-person and group costs, original and converted amounts, confirmed figures and estimates, plus omissions.
4. **Next actions** — Transfers, last entry, priority booking checks, and practical fallbacks.

### 5. Feature scope

#### Supported features

- **Trip inputs:** Destinations, transport or lodging links, redacted screenshots, drafts, and expenses.
- **Private planning:** Daily plans, route comparisons, group budgets, transfer reviews, and pre-departure checks.
- **Traveler constraints:** Adapt to dates, walking tolerance, baggage, access needs, and fixed reservations.

#### Unsupported features

- **External actions:** Booking, contacting operators, cancelling reservations, payments, or commitments.
- **Formal determinations:** Official entry eligibility, medical determinations, or insurance coverage decisions.
- **Real-time guarantees:** Current service, prices, weather, opening status, or accessible equipment.

Web and image access depends on your agent. For the offline CLI and local model, see [Terms](./TERMS.md).

### 6. Example files

- [Airport card and departure checklist](./skills/ai-travel-assistant/references/airport-day.md)
- [Outbound, return, and disruption walkthrough](./skills/ai-travel-assistant/references/example-airport-day.md)

- [Trip intake and comparison template](./skills/ai-travel-assistant/references/templates.md)
- [Worked route and group budget](./skills/ai-travel-assistant/references/example-budget.md)
- [Arrival-day and inter-station transfer examples](./skills/ai-travel-assistant/references/example-workflows.md)

For an offline demo, run `node travel.mjs demo` with Node.js 22 or later. Run `node travel.mjs check <file.json>` to validate your own plan. See the [CLI contract](./docs/agent-contract.md) for local Ollama generation and the JSON format.

---

[貢獻指南 / Contributing](./CONTRIBUTING.md) · [MIT Code License](./LICENSE) · [Documentation License](./LICENSE-DOCS.md)
