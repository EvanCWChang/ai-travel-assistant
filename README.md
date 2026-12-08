# AI Travel Assistant · AI 旅遊助手

[繁體中文](#繁體中文) · [English](#english)

## 繁體中文

貼上目的地、交通或住宿連結、截圖，或既有行程草稿。旅遊助手會先確認會改變行程的條件，再排出每天走得完的路線，列出預算、取捨和出發前要查證的資訊。

| 你想知道 | 旅遊助手提供 |
|---|---|
| 每天怎麼排？ | 按日期、區域與固定時段排程，列出交通、緩衝與備案 |
| 行程來得及嗎？ | 檢查時間重疊，標註待查的車次、末班車、營業與最後入場時間 |
| 這趟要花多少？ | 區分每人與全團、已知與估算、原幣與換算金額，指出尚未納入的費用 |
| 出發前要確認什麼？ | 針對預訂、天候、無障礙和重要轉乘，提供按優先順序排列的查核清單 |

### 在 Agent 裡使用

1. [下載 ZIP](https://github.com/EvanCWChang/ai-travel-assistant/archive/refs/heads/main.zip) 或 clone，找到 [`skills/ai-travel-assistant/`](skills/ai-travel-assistant/)。
2. **Codex**：把整個資料夾放進專案或個人的 `.agents/skills/`，用 `$ai-travel-assistant` 啟用。 [Codex Skill 指南](https://developers.openai.com/codex/skills)
3. **Claude Code**：把整個資料夾放進專案的 `.claude/skills/` 或個人的 `~/.claude/skills/`，用 `/ai-travel-assistant` 啟用。 [Claude Code Skill 指南](https://code.claude.com/docs/en/skills)
4. **其他 AI 工具**：將 [SKILL.md](skills/ai-travel-assistant/SKILL.md) 提供給 Agent，按需要附上同資料夾的 `references/`。無法瀏覽時，可以貼上已去識別的訂單文字或截圖。

> 幫我排京都兩天。兩人，不含住宿每天最多花 ¥12,000，希望少走路。第一天 13:00 抵達京都站，第二天 17:00 前要回到車站。先問會改變路線的問題，再列預算和待查證事項。

可直接開始，也可使用[需求與輸出模板](skills/ai-travel-assistant/references/templates.md)。[虛構案例](skills/ai-travel-assistant/references/example-workflows.md)展示了預算缺口與轉乘時間不足時的處理方式。

### 從命令列使用

需要 Node.js 22 以上。離線範例和 JSON 檢查無需安裝套件或提供 API Key。

```sh
git clone https://github.com/EvanCWChang/ai-travel-assistant.git
cd ai-travel-assistant
node travel.mjs demo
node travel.mjs check seed/demo.json
node --test
```

範例預期費用為 `totalMinor: 43000`（NT$430），`overBudget: false`，`conflicts: []`。選用本機 AI 時，先啟動 Ollama，將 `MODEL_NAME` 換成已安裝且在本機執行的模型。

```sh
node travel.mjs generate MODEL_NAME "規劃 2027-04-03 台北一日遊，預算新台幣 1500 元"
```

[CLI 格式契約](docs/agent-contract.md)說明時間欄位、同幣別計算和輸出狀態。[使用條款](TERMS.md)說明資料處理、來源和使用邊界。

## English

Plan a trip from a destination, a set of bookings, or a draft itinerary. The agent asks what would change the plan, then provides a day-by-day itinerary, group budget, feasible alternatives, and a prioritized verification list.

- **Codex:** copy [`skills/ai-travel-assistant/`](skills/ai-travel-assistant/) into `.agents/skills/` and invoke `$ai-travel-assistant`. [Codex skills](https://developers.openai.com/codex/skills)
- **Claude Code:** copy the same folder into `.claude/skills/` and invoke `/ai-travel-assistant`. [Claude Code skills](https://code.claude.com/docs/en/skills)
- **Other agents:** provide [SKILL.md](skills/ai-travel-assistant/SKILL.md) and attach its references as needed.
- **Offline CLI:** with Node.js 22 or later, run `node travel.mjs demo` from the repository. Use `node travel.mjs check <file.json>` to validate a plan or `node travel.mjs generate <model> "<request>"` with a running local Ollama instance.

> Plan two days in Kyoto for two people, with a combined daily budget of ¥12,000 excluding lodging. Keep walking light and flag what I should verify before leaving.

[Terms](TERMS.md) · [MIT License](LICENSE) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)
