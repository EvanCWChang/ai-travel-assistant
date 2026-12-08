# 安全政策

請透過 [GitHub 私人漏洞通報](https://github.com/EvanCWChang/ai-travel-assistant/security/advisories/new) 提交漏洞。公開 issue 請只使用虛構資料，避免附上憑證或真實旅程。

程式沒有 API Key 輸入或錄製功能。AI 模式只連到本機 Ollama 的固定網址，並拒絕 HTTP 重新導向。結果輸出到標準輸出，請自行管理重新導向後儲存的檔案及 shell 歷史。
