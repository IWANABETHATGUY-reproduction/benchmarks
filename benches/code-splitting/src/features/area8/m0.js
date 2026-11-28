import { scheduleEditor116 } from '../../core/m6.js';
import { periodRange1181 } from '../../common/0/m42.js';

function settingModel19140(x) {
  let acc = x;
  const columnSelect19141 = (x * 10 + 752) % 277;
  acc += columnSelect19141 > 152 ? columnSelect19141 - 28 : columnSelect19141;
  const clientModel19142 = [127, 142, 370, 162, 311, 472].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += clientModel19142.reduce((sum, n) => sum + n, 0) % 554;
  const ownerChild19143 = (x * 93 + 801) % 445;
  acc += ownerChild19143 > 175 ? ownerChild19143 - 24 : ownerChild19143;
  return acc;
}

function ticketDocument19144(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  const borderSupport19145 = `role query query screen ${x} calendar detail entry session user`;
  acc += borderSupport19145.length;
  const statusRoute19146 = new Map([['screenImage', 60], ['searchComment', 62], ['templateMonth', 4], ['badgeSlot', 84]]);
  acc += (statusRoute19146.get('screenImage') ?? 0) + statusRoute19146.size;
  return acc;
}

function parentEvent19147(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 13;
  }
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 7;
  }
  return acc;
}

function statusScale19148(x) {
  let acc = x;
  const panelOption19149 = { title: 'setting quota client batch', label: 'caption', size: 3, enabled: false };
  acc += panelOption19149.title.length + (panelOption19149.enabled ? panelOption19149.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 7;
  }
  const calendarCalendar19150 = new Map([['commitExport', 23], ['teamField', 30], ['modelPixel', 68], ['channelCheck', 49]]);
  acc += (calendarCalendar19150.get('commitExport') ?? 0) + calendarCalendar19150.size;
  const widthSpan19151 = `target ${x} banner`;
  acc += widthSpan19151.length;
  const messageRow19152 = (x * 68 + 310) % 207;
  acc += messageRow19152 > 135 ? messageRow19152 - 19 : messageRow19152;
  return acc;
}

function messageModal19153(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"row": 749}').header ?? 4;
  } catch {
    acc -= 1;
  }
  const limitGroup19154 = { title: 'role link debounce region', entry: 'option', size: 36, enabled: true };
  acc += limitGroup19154.title.length + (limitGroup19154.enabled ? limitGroup19154.size : 9);
  if (acc > 3330) {
    acc -= 844;
  } else {
    acc += 'draft style buffer'.length;
  }
  if (acc > 1038) {
    acc -= 713;
  } else {
    acc += 'cursor commit caption'.length;
  }
  return acc;
}

export function optionStatus19139(x) {
  return settingModel19140(x) +
    ticketDocument19144(x) +
    parentEvent19147(x) +
    statusScale19148(x) +
    messageModal19153(x) +
    scheduleEditor116.length +
    periodRange1181.length;
}
