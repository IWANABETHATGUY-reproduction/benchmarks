import { reportTask5495 } from './m11.js';
import { optionThread364 } from '../../core/m21.js';

function trackIcon5513(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 8; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const historyLabel5514 = `modal drawer step footer table ${x} lookup lookup`;
  acc += historyLabel5514.length;
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  const historyPanel5515 = { title: 'marker session cart data size', hover: 'document', size: 30, enabled: true };
  acc += historyPanel5515.title.length + (historyPanel5515.enabled ? historyPanel5515.size : 3);
  const rowTemplate5516 = { title: 'visible calendar payment', request: 'client', size: 37, enabled: false };
  acc += rowTemplate5516.title.length + (rowTemplate5516.enabled ? rowTemplate5516.size : 2);
  const regionVersion5517 = { title: 'theme section list edge collapse', group: 'payment', size: 3, enabled: false };
  acc += regionVersion5517.title.length + (regionVersion5517.enabled ? regionVersion5517.size : 7);
  const toggleHidden5518 = new Map([['modelZone', 19], ['folderChannel', 19], ['rangeExpand', 52], ['detailFooter', 64]]);
  acc += (toggleHidden5518.get('modelZone') ?? 0) + toggleHidden5518.size;
  try {
    acc += JSON.parse('{"row": 44}').code ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function memberTheme5519(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  const markerEntry5520 = { title: 'menu buffer table primary bound', digest: 'sort', size: 13, enabled: false };
  acc += markerEntry5520.title.length + (markerEntry5520.enabled ? markerEntry5520.size : 2);
  const progressMode5521 = [393, 302, 98, 102, 361, 238, 337].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += progressMode5521.reduce((sum, n) => sum + n, 0) % 6736;
  for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 25;
  }
  const customerBound5522 = (x * 44 + 519) % 68;
  acc += customerBound5522 > 40 ? customerBound5522 - 11 : customerBound5522;
  const activePopup5523 = [201, 291, 495, 455].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += activePopup5523.reduce((sum, n) => sum + n, 0) % 3479;
  return acc;
}

export function totalMenu5512(x) {
  return trackIcon5513(x) +
    memberTheme5519(x) +
    reportTask5495.length +
    optionThread364.length;
}
