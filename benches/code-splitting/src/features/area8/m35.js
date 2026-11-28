import { merge as rxMerge, combineLatest as rxCombineLatest } from 'rxjs';
import { valueCode19200 } from './m4.js';
import { optionEdge69 } from '../../core/m4.js';

function workspaceExport19726(x) {
  let acc = x;
  const projectConfirm19727 = { title: 'team view badge filter', debounce: 'message', size: 55, enabled: false };
  acc += projectConfirm19727.title.length + (projectConfirm19727.enabled ? projectConfirm19727.size : 2);
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 13;
  }
  try {
    acc += JSON.parse('{"team": 902}').order ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function digestCancel19725(x) {
  return workspaceExport19726(x) +
    rxMerge.length +
    rxCombineLatest.length +
    valueCode19200.length +
    optionEdge69.length;
}
