import { confirmSlot53 } from '../../core/m3.js';
import { sizeCell8 } from '../../core/m1.js';

function colorCheck2314(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 7;
  }
  const dateTarget2315 = `shadow ${x} value flag commit`;
  acc += dateTarget2315.length;
  const closeSummary2316 = [117, 431, 130, 144, 298].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += closeSummary2316.reduce((sum, n) => sum + n, 0) % 5226;
  return acc;
}

function documentSpan2317(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"entry": 760}').dashboard ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 692) {
    acc -= 127;
  } else {
    acc += 'bound picker support page'.length;
  }
  const formatTotal2318 = { title: 'layout score thread', height: 'cluster', size: 24, enabled: true };
  acc += formatTotal2318.title.length + (formatTotal2318.enabled ? formatTotal2318.size : 4);
  const invoiceFocus2319 = (x * 44 + 628) % 331;
  acc += invoiceFocus2319 > 22 ? invoiceFocus2319 - 5 : invoiceFocus2319;
  try {
    acc += JSON.parse('{"balance": 161}').calendar ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 21;
  }
  if (acc > 1775) {
    acc -= 469;
  } else {
    acc += 'confirm expand'.length;
  }
  return acc;
}

export function assetDelete2313(x) {
  return colorCheck2314(x) +
    documentSpan2317(x) +
    confirmSlot53.length +
    sizeCell8.length;
}
