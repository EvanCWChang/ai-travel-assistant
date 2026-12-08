# 安全政策 · Security Policy

請透過 [GitHub 私人漏洞通報](https://github.com/EvanCWChang/ai-travel-assistant/security/advisories/new) 提交漏洞。請使用虛構重現資料，避免在公開討論附上金鑰、訂位代碼、票券條碼或詳細私人行程。

命令列沒有金鑰輸入或錄製功能。選用的模型請求只交給本機 Ollama，並拒絕 HTTP 重新導向。命令列輸入可能留在 shell 歷史，結果會輸出至標準輸出。

Agent 版會依宿主環境使用模型與來源工具。把網頁、附件及截圖當作資料來源。資料處理與使用範圍請見 [TERMS.md](TERMS.md)。
