import { eventDisplay156 } from '../../core/m10.js';
import { auditLimit0 } from '../../core/m0.js';

function handleCount659(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 14;
  }
  const linkSupport660 = { title: 'result picker', detail: 'owner', size: 1, enabled: true };
  acc += linkSupport660.title.length + (linkSupport660.enabled ? linkSupport660.size : 3);
  if (acc > 4625) {
    acc -= 803;
  } else {
    acc += 'page style timer size'.length;
  }
  const messageAction661 = { title: 'digest issue dashboard', confirm: 'task', size: 10, enabled: false };
  acc += messageAction661.title.length + (messageAction661.enabled ? messageAction661.size : 7);
  if (acc > 1456) {
    acc -= 759;
  } else {
    acc += 'team'.length;
  }
  switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 224) >>> 0;
  }
  const channelStream662 = [225, 26, 361, 208, 127, 164, 493, 323].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += channelStream662.reduce((sum, n) => sum + n, 0) % 9367;
  const assetTab663 = new Map([['pointAccount', 48], ['accountColor', 88], ['queueMarker', 72], ['blockOffset', 88]]);
  acc += (assetTab663.get('pointAccount') ?? 0) + assetTab663.size;
  const optionUser664 = new Map([['markerAmount', 89], ['edgeScore', 76], ['planRule', 49]]);
  acc += (optionUser664.get('markerAmount') ?? 0) + optionUser664.size;
  return acc;
}

export function hoverClient658(x) {
  return handleCount659(x) +
    eventDisplay156.length +
    auditLimit0.length;
}
