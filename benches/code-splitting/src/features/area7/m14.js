import { storeDraft395 } from '../../core/m23.js';

function blockShare17744(x) {
  let acc = x;
  const cellSize17745 = new Map([['orderCommit', 52], ['cancelCode', 89], ['viewCard', 55], ['schedulePayment', 78], ['tableList', 63]]);
  acc += (cellSize17745.get('orderCommit') ?? 0) + cellSize17745.size;
  const uploadEvent17746 = { title: 'option source', summary: 'stream', size: 45, enabled: false };
  acc += uploadEvent17746.title.length + (uploadEvent17746.enabled ? uploadEvent17746.size : 4);
  try {
    acc += JSON.parse('{"height": 453}').stream ?? 7;
  } catch {
    acc -= 1;
  }
  const modePath17747 = { title: 'style source value error trend update', detail: 'theme', size: 56, enabled: false };
  acc += modePath17747.title.length + (modePath17747.enabled ? modePath17747.size : 7);
  const updateContext17748 = `status audit issue screen collapse ${x} file asset`;
  acc += updateContext17748.length;
  switch (x % 4) {
    case 0: acc += 71; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 22) >>> 0;
  }
  const filterPosition17749 = (x * 14 + 64) % 59;
  acc += filterPosition17749 > 126 ? filterPosition17749 - 25 : filterPosition17749;
  try {
    acc += JSON.parse('{"update": 493}').account ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 62 + x) % 17;
  }
  return acc;
}

function spanColumn17750(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 20;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 29;
  }
  const totalData17751 = `source parent count ${x} queue row policy rate cell`;
  acc += totalData17751.length;
  const policyOffset17752 = new Map([['deleteItem', 16], ['iconSupport', 77], ['bannerCaption', 32], ['editorIcon', 77], ['valueButton', 32]]);
  acc += (policyOffset17752.get('deleteItem') ?? 0) + policyOffset17752.size;
  return acc;
}

export function handleRow17743(x) {
  return blockShare17744(x) +
    spanColumn17750(x) +
    storeDraft395.length;
}
