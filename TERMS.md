# Use and scope · 使用範圍

## 繁體中文

本專案提供可自行安裝的 Skill 和命令列程式，用於私人規劃旅行、比較選項及出發前查核。價格、班次、營業時間、入境條件和無障礙設施可能變動，應在出發或預訂前向相關業者與官方機關確認。

原版 Skill 可整理行程需求、確認固定訂單、估算費用、比較交通方案，並標出資料缺口與備案。訂位、付款、取消、對外聯絡及正式入境、醫療或保險決定由使用者處理。

請只使用有權存取或分享的資料，移除證件號、訂位代碼及其他不必要的個人資訊。CLI 的 `demo` 和 `check` 在本機執行；`generate` 將需求交給本機 Ollama。Skill 資料處理由宿主 Agent 的設定與條款決定。程式及文件依 [MIT](./LICENSE) 授權。

## English

This repository provides a self-installable skill and CLI for private trip preparation, comparison, and pre-departure checks. Verify schedules, prices, opening hours, accessibility, and entry requirements with the relevant operators and authorities.

The shipped workflow organizes constraints, reviews bookings, estimates costs, compares routes, and flags uncertain legs and fallbacks. The traveler controls reservations, payments, cancellations, outreach, and decisions requiring official or professional review.

Use sources you are entitled to share and redact booking codes and unnecessary personal details. The CLI demo and checks run locally. The optional generation command sends the prompt to local Ollama, and the skill uses its host agent’s data handling. See the [MIT License](./LICENSE) for the code and documentation terms.
