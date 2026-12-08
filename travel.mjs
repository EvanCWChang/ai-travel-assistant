import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const demo = new URL('./seed/demo.json', import.meta.url);
const currency = /^[A-Z]{3}$/;
const time = /^([01]\d|2[0-3]):[0-5]\d$/;
const date = /^\d{4}-\d{2}-\d{2}$/;
const minutes = (value) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
const positiveText = (value) => typeof value === 'string' && Boolean(value.trim());
const amount = (value) => Number.isSafeInteger(value) && value >= 0;
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const validDate = (value) => typeof value === 'string' && date.test(value) &&
  new Date(value).toJSON()?.slice(0, 10) === value;

export function checkPlan(plan, source = 'user_input') {
  if (!object(plan) || !positiveText(plan.destination) || !positiveText(plan.timeZone) ||
      typeof plan.currency !== 'string' || !currency.test(plan.currency) ||
      !amount(plan.budgetMinor) || !Array.isArray(plan.activities) || !plan.activities.length) {
    throw new Error('需要目的地、時區、三字母幣別、整數預算與至少一項活動。');
  }
  new Intl.DateTimeFormat('en', { timeZone: plan.timeZone });
  const activities = plan.activities.map((item, index) => {
    if (!object(item) || !positiveText(item.name) || !validDate(item.date) ||
        typeof item.start !== 'string' || typeof item.end !== 'string' ||
        !time.test(item.start) || !time.test(item.end) || minutes(item.start) >= minutes(item.end) ||
        !amount(item.costMinor)) {
      throw new Error(`第 ${index + 1} 項活動的名稱、日期、起迄時間或費用無效。跨午夜活動請拆成兩天的活動。`);
    }
    return { id: index + 1, name: item.name, date: item.date, start: item.start, end: item.end,
      costMinor: item.costMinor, source: { kind: source }, factCheck: 'unverified' };
  });
  activities.sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  const conflicts = [];
  let latest = null;
  let totalMinor = 0;
  for (const item of activities) {
    if (latest?.date === item.date && item.start < latest.end) {
      conflicts.push([latest.id, item.id]);
    }
    if (latest?.date !== item.date || item.end > latest.end) latest = item;
    totalMinor += item.costMinor;
    if (!Number.isSafeInteger(totalMinor)) throw new Error('費用總和超過可精確處理的範圍。');
  }
  return {
    destination: plan.destination, timeZone: plan.timeZone, currency: plan.currency,
    budgetMinor: plan.budgetMinor, totalMinor, overBudget: totalMinor > plan.budgetMinor,
    conflicts, activities,
    notes: ['費用只加總列出的同幣別項目。', '景點、營業時間、交通時間和價格未核實。']
  };
}

export async function generatePlan(model, request, fetchModel = fetch) {
  const response = await fetchModel('http://127.0.0.1:11434/api/chat', {
    method: 'POST',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify({
      model, stream: false, format: 'json',
      messages: [
        { role: 'system', content: '產生旅遊草案 JSON 物件。欄位 destination、timeZone (IANA)、currency (ISO 三字母)、budgetMinor (最小貨幣單位非負整數)、activities (陣列)。每項活動有 name、date (YYYY-MM-DD)、start 與 end (24 小時 HH:MM，同一天)、costMinor (同幣別最小貨幣單位非負整數)。若資訊不足就合理假設。' },
        { role: 'user', content: request }
      ]
    })
  });
  if (!response.ok) throw new Error(`本機 Ollama 回傳 HTTP ${response.status}。請確認服務與指定模型可用。`);
  const payload = await response.json();
  return checkPlan(JSON.parse(payload.message?.content ?? ''), 'llm_generated');
}

async function main(args) {
  const [command, input, ...rest] = args;
  if (command === 'demo' && args.length === 1) {
    return checkPlan(JSON.parse(await readFile(demo, 'utf8')), 'synthetic_demo');
  }
  if (command === 'check' && input && !rest.length) {
    return checkPlan(JSON.parse(await readFile(input, 'utf8')));
  }
  if (command === 'generate' && input && positiveText(rest.join(' '))) {
    return generatePlan(input, rest.join(' '));
  }
  throw new Error('用法：node travel.mjs demo | check <行程.json> | generate <本機模型名稱> <行程需求>');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(JSON.stringify(await main(process.argv.slice(2)), null, 2));
  } catch (error) {
    const hint = error.cause?.code === 'ECONNREFUSED' ? '請先啟動本機 Ollama。' : error.message;
    console.error(hint);
    process.exitCode = 1;
  }
}
