import { eventLookup291 } from '../../core/m17.js';

function reportSheet21556(x) {
  let acc = x;
  const edgeSupport21557 = `route device ${x} address flag customer profile owner`;
  acc += edgeSupport21557.length;
  try {
    acc += JSON.parse('{"span": 369}').apply ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"anchor": 876}').record ?? 1;
  } catch {
    acc -= 1;
  }
  const workspaceComment21558 = [66, 99, 191, 349].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += workspaceComment21558.reduce((sum, n) => sum + n, 0) % 9317;
  return acc;
}

function shareLabel21559(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 14;
  }
  const batchRule21560 = `city height image ${x} template format image`;
  acc += batchRule21560.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 17;
  }
  const limitInput21561 = { title: 'footer param', export: 'message', size: 24, enabled: true };
  acc += limitInput21561.title.length + (limitInput21561.enabled ? limitInput21561.size : 3);
  const rateMargin21562 = { title: 'hover plan', thread: 'message', size: 24, enabled: true };
  acc += rateMargin21562.title.length + (rateMargin21562.enabled ? rateMargin21562.size : 8);
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  return acc;
}

export function exportWidth21555(x) {
  return reportSheet21556(x) +
    shareLabel21559(x) +
    eventLookup291.length;
}
