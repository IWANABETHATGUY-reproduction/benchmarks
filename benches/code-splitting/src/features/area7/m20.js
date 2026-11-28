import { templateRow17466 } from './m0.js';
import { handleRow17743 } from './m14.js';
import { cursorToken87 } from '../../core/m5.js';

function batchSort17831(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 230) >>> 0;
  }
  const trackLoader17832 = (x * 3 + 110) % 359;
  acc += trackLoader17832 > 118 ? trackLoader17832 - 39 : trackLoader17832;
  const resultPolicy17833 = (x * 60 + 609) % 421;
  acc += resultPolicy17833 > 92 ? resultPolicy17833 - 4 : resultPolicy17833;
  const borderTemplate17834 = { title: 'batch record', shadow: 'merge', size: 28, enabled: false };
  acc += borderTemplate17834.title.length + (borderTemplate17834.enabled ? borderTemplate17834.size : 4);
  try {
    acc += JSON.parse('{"search": 514}').data ?? 9;
  } catch {
    acc -= 1;
  }
  const noticeRequest17835 = [303, 383, 382, 465].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += noticeRequest17835.reduce((sum, n) => sum + n, 0) % 435;
  const pathBlock17836 = `count ${x} period`;
  acc += pathBlock17836.length;
  return acc;
}

export function invoiceMargin17830(x) {
  return batchSort17831(x) +
    templateRow17466.length +
    handleRow17743.length +
    cursorToken87.length;
}
