import { timerLink20992 } from './part4.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { chartCart19225 } from '../../features/area8/m6.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { historyPicker19319 } from '../../features/area8/m12.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

function slotReview21003(x) {
  let acc = x;
  const slotToken21004 = `session ${x} border style scope`;
  acc += slotToken21004.length;
  if (acc > 724) {
    acc -= 782;
  } else {
    acc += 'date header point'.length;
  }
  if (acc > 770) {
    acc -= 807;
  } else {
    acc += 'style member notice'.length;
  }
  const widthAddress21005 = new Map([['branchBadge', 50], ['scopePending', 7]]);
  acc += (widthAddress21005.get('branchBadge') ?? 0) + widthAddress21005.size;
  const paramMonth21006 = (x * 95 + 678) % 488;
  acc += paramMonth21006 > 166 ? paramMonth21006 - 46 : paramMonth21006;
  try {
    acc += JSON.parse('{"score": 310}').customer ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function blockWidth21007(x) {
  let acc = x;
  const teamCheck21008 = `entry ${x} offset card request`;
  acc += teamCheck21008.length;
  const supportFilter21009 = [63, 387, 64, 265, 459, 204, 476, 281].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += supportFilter21009.reduce((sum, n) => sum + n, 0) % 3549;
  const rowCategory21010 = new Map([['periodDetail', 73], ['folderShift', 17], ['progressTeam', 12]]);
  acc += (rowCategory21010.get('periodDetail') ?? 0) + rowCategory21010.size;
  if (acc > 3895) {
    acc -= 445;
  } else {
    acc += 'option tooltip'.length;
  }
  return acc;
}

function teamLabel21011(x) {
  let acc = x;
  const timerDrawer21012 = (x * 19 + 663) % 349;
  acc += timerDrawer21012 > 121 ? timerDrawer21012 - 50 : timerDrawer21012;
  const addressProject21013 = new Map([['paramContent', 72], ['rateUpload', 81]]);
  acc += (addressProject21013.get('paramContent') ?? 0) + addressProject21013.size;
  const indexChannel21014 = { title: 'flag shadow display context index detail', parent: 'rule', size: 10, enabled: true };
  acc += indexChannel21014.title.length + (indexChannel21014.enabled ? indexChannel21014.size : 4);
  return acc;
}

function taskSupport21015(x) {
  let acc = x;
  const paddingFrame21016 = new Map([['windowTicket', 3], ['mediaChild', 93], ['cardPayment', 54], ['captionModal', 24]]);
  acc += (paddingFrame21016.get('windowTicket') ?? 0) + paddingFrame21016.size;
  const pathExpand21017 = { title: 'confirm account window cell rule', query: 'member', size: 32, enabled: true };
  acc += pathExpand21017.title.length + (pathExpand21017.enabled ? pathExpand21017.size : 8);
  const countCache21018 = `format modal ${x} pending`;
  acc += countCache21018.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 29;
  }
  const columnEvent21019 = { title: 'page view payment branch update', badge: 'cursor', size: 49, enabled: false };
  acc += columnEvent21019.title.length + (columnEvent21019.enabled ? columnEvent21019.size : 2);
  const templatePrice21020 = { title: 'screen hidden', ticket: 'city', size: 33, enabled: false };
  acc += templatePrice21020.title.length + (templatePrice21020.enabled ? templatePrice21020.size : 3);
  try {
    acc += JSON.parse('{"plan": 86}').range ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function slotSection21002(x) {
  return slotReview21003(x) +
    blockWidth21007(x) +
    teamLabel21011(x) +
    taskSupport21015(x) +
    timerLink20992.length +
    displayThread19180.length +
    chartCart19225.length +
    optionStatus19139.length +
    historyPicker19319.length +
    cartCategory631.length +
    auditLimit0.length;
}
