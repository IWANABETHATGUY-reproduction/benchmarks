import { trackSection12420 } from '../../features/area4/m3.js';
import { layoutToggle12643 } from '../../features/area4/m18.js';
import { totalUpload640 } from '../../common/0/m1.js';

function fieldProfile13379(x) {
  let acc = x;
  if (acc > 3547) {
    acc -= 261;
  } else {
    acc += 'header button'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 23;
  }
  const uploadRoute13380 = (x * 87 + 380) % 412;
  acc += uploadRoute13380 > 97 ? uploadRoute13380 - 40 : uploadRoute13380;
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 29;
  }
  switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  const filterVisible13381 = new Map([['policyColor', 70], ['errorMember', 21], ['themeConfig', 5]]);
  acc += (filterVisible13381.get('policyColor') ?? 0) + filterVisible13381.size;
  return acc;
}

function supportExpand13382(x) {
  let acc = x;
  const exportCalendar13383 = { title: 'project source', window: 'column', size: 13, enabled: true };
  acc += exportCalendar13383.title.length + (exportCalendar13383.enabled ? exportCalendar13383.size : 6);
  const policyStatus13384 = new Map([['workspaceCustomer', 24], ['scoreSeries', 68], ['columnSample', 20]]);
  acc += (policyStatus13384.get('workspaceCustomer') ?? 0) + policyStatus13384.size;
  const progressModel13385 = { title: 'source cluster filter commit', range: 'active', size: 28, enabled: false };
  acc += progressModel13385.title.length + (progressModel13385.enabled ? progressModel13385.size : 6);
  const cursorCommit13386 = new Map([['sortWorkspace', 98], ['groupPanel', 55], ['toggleLocale', 94], ['auditAccount', 58]]);
  acc += (cursorCommit13386.get('sortWorkspace') ?? 0) + cursorCommit13386.size;
  switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  const windowRow13387 = `padding color ${x} tooltip`;
  acc += windowRow13387.length;
  const pointTimer13388 = new Map([['ticketPanel', 26], ['boundEvent', 44]]);
  acc += (pointTimer13388.get('ticketPanel') ?? 0) + pointTimer13388.size;
  return acc;
}

export function slotSize13378(x) {
  return fieldProfile13379(x) +
    supportExpand13382(x) +
    trackSection12420.length +
    layoutToggle12643.length +
    totalUpload640.length;
}
