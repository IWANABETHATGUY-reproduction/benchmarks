import { slotSize13378 } from './part1.js';
import { tagSetting12518 } from '../../features/area4/m9.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function viewColumn13390(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 30;
  }
  const slotNumber13391 = { title: 'scope marker mode price schedule caption', context: 'batch', size: 10, enabled: true };
  acc += slotNumber13391.title.length + (slotNumber13391.enabled ? slotNumber13391.size : 4);
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 23;
  }
  if (acc > 2918) {
    acc -= 862;
  } else {
    acc += 'range limit'.length;
  }
  try {
    acc += JSON.parse('{"lookup": 252}').group ?? 2;
  } catch {
    acc -= 1;
  }
  const modelCaption13392 = [375, 265, 369, 96].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += modelCaption13392.reduce((sum, n) => sum + n, 0) % 2790;
  return acc;
}

function profileTotal13393(x) {
  let acc = x;
  const cacheQuery13394 = `record focus ${x} audit active popup handle`;
  acc += cacheQuery13394.length;
  const focusAsset13395 = { title: 'context field period vendor', border: 'delete', size: 56, enabled: true };
  acc += focusAsset13395.title.length + (focusAsset13395.enabled ? focusAsset13395.size : 7);
  const calendarCursor13396 = new Map([['configList', 27], ['profileUser', 33]]);
  acc += (calendarCursor13396.get('configList') ?? 0) + calendarCursor13396.size;
  const imageDrawer13397 = `padding link offset zone ${x} amount`;
  acc += imageDrawer13397.length;
  const modeSection13398 = { title: 'draft stream theme size template', icon: 'page', size: 24, enabled: false };
  acc += modeSection13398.title.length + (modeSection13398.enabled ? modeSection13398.size : 9);
  const colorPlan13399 = [190, 461, 209].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += colorPlan13399.reduce((sum, n) => sum + n, 0) % 5841;
  return acc;
}

function versionProfile13400(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 67) >>> 0;
  }
  const optionActive13401 = (x * 44 + 297) % 393;
  acc += optionActive13401 > 50 ? optionActive13401 - 32 : optionActive13401;
  const filterBound13402 = { title: 'range title', modal: 'merge', size: 42, enabled: false };
  acc += filterBound13402.title.length + (filterBound13402.enabled ? filterBound13402.size : 6);
  if (acc > 4471) {
    acc -= 664;
  } else {
    acc += 'period route theme'.length;
  }
  return acc;
}

export function clientDashboard13389(x) {
  return viewColumn13390(x) +
    profileTotal13393(x) +
    versionProfile13400(x) +
    slotSize13378.length +
    tagSetting12518.length +
    groupContact12372.length +
    totalUpload640.length;
}
