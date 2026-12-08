# 行程 JSON

輸入物件欄位為 `destination`、`timeZone`（IANA 時區）、`currency`（三個大寫字母）、`budgetMinor`（非負整數）及至少一項 `activities`。每項活動包含 `name`、`date`（YYYY-MM-DD）、`start`、`end`（同日 HH:MM，結束晚於開始）與 `costMinor`。金額皆採同一幣別的最小貨幣單位。

輸出包含加總 `totalMinor`、超支旗標 `overBudget`、以原始活動 ID 表示的重疊清單 `conflicts`，以及排序後的活動。重疊清單每項列出一組證實衝突的活動 ID，密集重疊時可能有其他組合。相鄰且時間不重疊的活動可通過時間檢查。

`source.kind` 可以是 `synthetic_demo`、`user_input` 或 `llm_generated`。各活動的 `factCheck` 為 `unverified`。使用者與下游程式應以官方資訊查核。
