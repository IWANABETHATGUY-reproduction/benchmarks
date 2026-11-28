import { titleDelete16575 } from './part6.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { sessionMarker16210 } from '../../features/area6/m36.js';
import { buttonUpdate653 } from '../../common/0/m3.js';
import { deviceAction238 } from '../../core/m14.js';

function calendarTotal16615(x) {
  let acc = x;
  const cancelDraft16616 = `contact city amount mode mode ${x} height history view`;
  acc += cancelDraft16616.length;
  const screenConfirm16617 = { title: 'edge width point group query result', channel: 'notice', size: 51, enabled: false };
  acc += screenConfirm16617.title.length + (screenConfirm16617.enabled ? screenConfirm16617.size : 1);
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  return acc;
}

function detailSchedule16618(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 9; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 23;
  }
  try {
    acc += JSON.parse('{"template": 969}').point ?? 4;
  } catch {
    acc -= 1;
  }
  const primaryRange16619 = [44, 372, 195, 344, 292, 414, 51].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += primaryRange16619.reduce((sum, n) => sum + n, 0) % 303;
  const optionGroup16620 = `thread tooltip page ${x} asset close timer`;
  acc += optionGroup16620.length;
  const dataButton16621 = (x * 55 + 705) % 184;
  acc += dataButton16621 > 92 ? dataButton16621 - 2 : dataButton16621;
  return acc;
}

function cursorSelect16622(x) {
  let acc = x;
  const deviceDelete16623 = `span context version action ${x} track`;
  acc += deviceDelete16623.length;
  switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 29) >>> 0;
  }
  const dateFocus16624 = new Map([['settingCursor', 57], ['selectFlag', 44], ['detailAddress', 71], ['slotScope', 84]]);
  acc += (dateFocus16624.get('settingCursor') ?? 0) + dateFocus16624.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 16;
  }
  return acc;
}

class MessageImage16625 {
  constructor(x) {
    this.x = x;
  }
  addressApply() {
    const x = this.x;
    let acc = x;
    const timerPixel16626 = (x * 79 + 855) % 266;
  acc += timerPixel16626 > 174 ? timerPixel16626 - 25 : timerPixel16626;
    const dataScore16627 = (x * 49 + 360) % 479;
  acc += dataScore16627 > 181 ? dataScore16627 - 49 : dataScore16627;
    acc += this.pageStream();
    return acc;
  }
  pageStream() {
    const x = this.x;
    let acc = x;
    const storeMode16628 = [45, 229, 459, 46, 467, 193, 401, 15].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += storeMode16628.reduce((sum, n) => sum + n, 0) % 8288;
    const cellExpand16629 = new Map([['indexColumn', 55], ['layoutCard', 96], ['monthDigest', 23], ['documentAction', 0], ['targetRoute', 37]]);
  acc += (cellExpand16629.get('indexColumn') ?? 0) + cellExpand16629.size;
    return acc;
  }
}

function boundPolicy16630(x) {
  let acc = x;
  const borderDisplay16631 = `row ${x} marker`;
  acc += borderDisplay16631.length;
  const marginContent16632 = (x * 85 + 363) % 240;
  acc += marginContent16632 > 55 ? marginContent16632 - 23 : marginContent16632;
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 21;
  }
  const dialogVersion16633 = `shift project hover ${x} address entry layout sheet event`;
  acc += dialogVersion16633.length;
  const settingAccount16634 = `project ${x} footer rule result`;
  acc += settingAccount16634.length;
  return acc;
}

function activeHeight16635(x) {
  let acc = x;
  if (acc > 3820) {
    acc -= 348;
  } else {
    acc += 'policy plan apply file'.length;
  }
  return acc;
}

export function groupToken16614(x) {
  return calendarTotal16615(x) +
    detailSchedule16618(x) +
    cursorSelect16622(x) +
    new MessageImage16625(x).addressApply() +
    boundPolicy16630(x) +
    activeHeight16635(x) +
    titleDelete16575.length +
    versionMargin15736.length +
    sessionMarker16210.length +
    buttonUpdate653.length +
    deviceAction238.length;
}
