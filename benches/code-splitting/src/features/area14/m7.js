import { dialogTooltip29882 } from './m0.js';
import { filterChart29888 } from './m1.js';
import { storeDraft395 } from '../../core/m23.js';
import { cartCategory631 } from '../../common/0/m0.js';

function stepMember29970(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 18;
  }
  try {
    acc += JSON.parse('{"token": 414}').number ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 1870) {
    acc -= 695;
  } else {
    acc += 'comment review'.length;
  }
  if (acc > 3156) {
    acc -= 524;
  } else {
    acc += 'address message content'.length;
  }
  const captionExport29971 = `count project device workspace workspace ${x} cancel update error edge`;
  acc += captionExport29971.length;
  const tableFooter29972 = new Map([['cardBorder', 0], ['scheduleHistory', 50], ['localeBranch', 62]]);
  acc += (tableFooter29972.get('cardBorder') ?? 0) + tableFooter29972.size;
  return acc;
}

export function slotPreview29969(x) {
  return stepMember29970(x) +
    dialogTooltip29882.length +
    filterChart29888.length +
    storeDraft395.length +
    cartCategory631.length;
}
