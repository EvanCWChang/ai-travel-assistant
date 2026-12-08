# 貢獻指南 · Contributing

- 更新 Skill 時，將各模式共用的決策規則留在 `SKILL.md`。把模板、查核細節和虛構案例放在 `references/`，並從主指令連結。
- 更新 CLI 時，使用 Node.js 22 以上執行 `node --test` 和 `node travel.mjs demo`。若變更輸入或輸出格式，一併更新 [格式契約](docs/agent-contract.md)。
- 提交 PR 時說明使用情境、行為變更及驗證結果。用虛構旅客、預訂和行程，請勿提交憑證、票券或含私人行程的截圖。
- 對外部資料應先確認再分發權利與署名義務，並在 [資料聲明](seed/NOTICE) 登記。提交須有權依 [MIT 授權](LICENSE) 分發。

Describe the user scenario, behavior change, and validation in your pull request. Keep examples synthetic and document any separately licensed data.
