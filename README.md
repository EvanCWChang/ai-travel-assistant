# AI 旅遊助手

用本機模型將旅遊需求整理成行程草案，並檢查時間重疊與預算。內建離線範例，無需安裝模型、建立帳號或提供 API Key。

## 快速開始

需要 Node.js 22 或更新版本。專案無第三方套件，下載 ZIP 並解壓縮，或執行以下命令。

```sh
git clone https://github.com/EvanCWChang/ai-travel-assistant.git
cd ai-travel-assistant
node travel.mjs demo
```

範例會輸出虛構旅程的 JSON。預算與費用以同一幣別的最小貨幣單位表示，例如 `43000` 分是 NT$430。預期結果為 `totalMinor: 43000`、`overBudget: false`、`conflicts: []`。

## 檢查自己的行程

複製 [範例資料](seed/demo.json)，修改日期、時間、費用和時區後執行：

```sh
node travel.mjs check my-plan.json
```

## 使用本機 AI

啟動本機 Ollama，並選擇已安裝且在本機執行的模型。以下命令中的 `MODEL_NAME` 請換成你的模型名稱。

```sh
node travel.mjs generate MODEL_NAME "規劃 2027-04-03 的台北一日行程，預算新台幣 1500 元"
```

指令會將需求送到 `127.0.0.1:11434`，並檢查回傳格式。模型來源、模型授權及 Ollama 設定由使用者管理。模型格式有誤時，指令會回報錯誤。欄位與行為請見 [行程格式](docs/agent-contract.md)。

## 查核範圍

程式檢查時間重疊與同幣別費用加總。所有景點、營業時間、交通時間及價格都標為未核實。出發或預訂前，請用官方資訊核對。

```sh
node --test
```

[使用限制與資料處理](DISCLAIMER.md) · [安全政策](SECURITY.md) · [貢獻指南](CONTRIBUTING.md) · [MIT 授權](LICENSE)
