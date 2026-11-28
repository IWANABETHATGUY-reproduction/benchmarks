import { displayPanel15742 } from './m3.js';
import { optionThread364 } from '../../core/m21.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function userActive15776(x) {
  let acc = x;
  const imageMessage15777 = `detail balance ${x} position number link`;
  acc += imageMessage15777.length;
  const digestTooltip15778 = (x * 91 + 344) % 453;
  acc += digestTooltip15778 > 8 ? digestTooltip15778 - 14 : digestTooltip15778;
  const channelTheme15779 = new Map([['taskFilter', 70], ['positionFlag', 1]]);
  acc += (channelTheme15779.get('taskFilter') ?? 0) + channelTheme15779.size;
  if (acc > 1410) {
    acc -= 825;
  } else {
    acc += 'hover track'.length;
  }
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  return acc;
}

function parentLink15780(x) {
  let acc = x;
  const monthSample15781 = `email pending caption source ${x} sheet screen height toggle branch`;
  acc += monthSample15781.length;
  const planProgress15782 = `digest ${x} price update support`;
  acc += planProgress15782.length;
  switch (x % 4) {
    case 0: acc += 18; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  try {
    acc += JSON.parse('{"margin": 630}').delete ?? 4;
  } catch {
    acc -= 1;
  }
  const linkCode15783 = (x * 57 + 488) % 211;
  acc += linkCode15783 > 68 ? linkCode15783 - 35 : linkCode15783;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 24;
  }
  const tooltipButton15784 = { title: 'route task customer marker file image', table: 'report', size: 48, enabled: false };
  acc += tooltipButton15784.title.length + (tooltipButton15784.enabled ? tooltipButton15784.size : 5);
  const toggleCell15785 = `display edge ${x} cart search series`;
  acc += toggleCell15785.length;
  return acc;
}

function detailVisible15786(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 14;
  }
  const queueProgress15787 = (x * 94 + 776) % 279;
  acc += queueProgress15787 > 12 ? queueProgress15787 - 23 : queueProgress15787;
  const targetBatch15788 = new Map([['trendColor', 56], ['routeDate', 5], ['emailWorkspace', 76], ['requestPicker', 38]]);
  acc += (targetBatch15788.get('trendColor') ?? 0) + targetBatch15788.size;
  const balanceSummary15789 = (x * 18 + 482) % 319;
  acc += balanceSummary15789 > 18 ? balanceSummary15789 - 50 : balanceSummary15789;
  return acc;
}

function auditPadding15790(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 12;
  }
  return acc;
}

export function dialogTheme15775(x) {
  return userActive15776(x) +
    parentLink15780(x) +
    detailVisible15786(x) +
    auditPadding15790(x) +
    displayPanel15742.length +
    optionThread364.length +
    drawerMargin665.length;
}
