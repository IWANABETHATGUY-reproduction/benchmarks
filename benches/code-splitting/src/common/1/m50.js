import { auditLimit0 } from '../../core/m0.js';
import { tagFlag130 } from '../../core/m8.js';
import { cartCategory631 } from '../0/m0.js';

function planTooltip1281(x) {
  let acc = x;
  const handleCount1282 = (x * 10 + 477) % 420;
  acc += handleCount1282 > 143 ? handleCount1282 - 30 : handleCount1282;
  try {
    acc += JSON.parse('{"export": 485}').event ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 30 + x) % 8;
  }
  try {
    acc += JSON.parse('{"progress": 732}').border ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  const customerQuota1283 = [177, 53, 317, 145, 427, 282].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += customerQuota1283.reduce((sum, n) => sum + n, 0) % 9924;
  const visibleRate1284 = { title: 'batch child channel session marker', token: 'channel', size: 18, enabled: true };
  acc += visibleRate1284.title.length + (visibleRate1284.enabled ? visibleRate1284.size : 9);
  return acc;
}

function quotaCursor1285(x) {
  let acc = x;
  const scopeChannel1286 = { title: 'step rule', popup: 'thread', size: 48, enabled: true };
  acc += scopeChannel1286.title.length + (scopeChannel1286.enabled ? scopeChannel1286.size : 2);
  if (acc > 2137) {
    acc -= 826;
  } else {
    acc += 'filter customer card'.length;
  }
  const tableExport1287 = new Map([['activeRecord', 11], ['totalSample', 63], ['contextTask', 60], ['boundScreen', 41]]);
  acc += (tableExport1287.get('activeRecord') ?? 0) + tableExport1287.size;
  return acc;
}

function editorContext1288(x) {
  let acc = x;
  const tagSummary1289 = new Map([['columnRoute', 15], ['workspaceAudit', 12]]);
  acc += (tagSummary1289.get('columnRoute') ?? 0) + tagSummary1289.size;
  return acc;
}

export function reviewBound1280(x) {
  return planTooltip1281(x) +
    quotaCursor1285(x) +
    editorContext1288(x) +
    auditLimit0.length +
    tagFlag130.length +
    cartCategory631.length;
}
