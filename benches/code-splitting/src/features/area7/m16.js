import { timerTab17506 } from './m1.js';
import { scheduleEditor116 } from '../../core/m6.js';

function imageCaption17780(x) {
  let acc = x;
  const fieldHeader17781 = { title: 'session border number', message: 'store', size: 44, enabled: true };
  acc += fieldHeader17781.title.length + (fieldHeader17781.enabled ? fieldHeader17781.size : 2);
  const priceResult17782 = { title: 'vendor audit label month version member', popup: 'step', size: 50, enabled: true };
  acc += priceResult17782.title.length + (priceResult17782.enabled ? priceResult17782.size : 5);
  const planBorder17783 = `count ${x} expand toggle update`;
  acc += planBorder17783.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 8;
  }
  return acc;
}

function pickerDate17784(x) {
  let acc = x;
  const parentChild17785 = { title: 'result entry support template event loader', context: 'padding', size: 38, enabled: true };
  acc += parentChild17785.title.length + (parentChild17785.enabled ? parentChild17785.size : 2);
  const mediaPolicy17786 = `role notice ${x} input version shadow margin cluster`;
  acc += mediaPolicy17786.length;
  try {
    acc += JSON.parse('{"date": 540}').edge ?? 4;
  } catch {
    acc -= 1;
  }
  const panelRole17787 = `field ${x} source session`;
  acc += panelRole17787.length;
  const accountExport17788 = new Map([['slotFrame', 95], ['cacheToggle', 31], ['hiddenLabel', 23], ['seriesAmount', 13], ['widthRole', 80]]);
  acc += (accountExport17788.get('slotFrame') ?? 0) + accountExport17788.size;
  return acc;
}

export function collapseProfile17779(x) {
  return imageCaption17780(x) +
    pickerDate17784(x) +
    timerTab17506.length +
    scheduleEditor116.length;
}
