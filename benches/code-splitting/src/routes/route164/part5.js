import { previewIssue28601 } from '../../features/area13/m21.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { hoverClient658 } from '../../common/0/m4.js';
import { sizeCell8 } from '../../core/m1.js';

function fieldReport29507(x) {
  let acc = x;
  const slotMarker29508 = (x * 70 + 478) % 419;
  acc += slotMarker29508 > 53 ? slotMarker29508 - 11 : slotMarker29508;
  try {
    acc += JSON.parse('{"item": 144}').tab ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 18;
  }
  return acc;
}

function scheduleProgress29509(x) {
  let acc = x;
  const cellInput29510 = new Map([['planOption', 63], ['slotProfile', 69], ['commentTheme', 41], ['batchTag', 9], ['noticeBranch', 70]]);
  acc += (cellInput29510.get('planOption') ?? 0) + cellInput29510.size;
  const amountTeam29511 = { title: 'content point row width city context', display: 'point', size: 29, enabled: false };
  acc += amountTeam29511.title.length + (amountTeam29511.enabled ? amountTeam29511.size : 7);
  const userLink29512 = [451, 168, 345].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += userLink29512.reduce((sum, n) => sum + n, 0) % 9763;
  return acc;
}

function commitField29513(x) {
  let acc = x;
  const modalHover29514 = { title: 'path dialog draft trend input config', scope: 'marker', size: 60, enabled: true };
  acc += modalHover29514.title.length + (modalHover29514.enabled ? modalHover29514.size : 9);
  try {
    acc += JSON.parse('{"apply": 617}').token ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 2018) {
    acc -= 429;
  } else {
    acc += 'channel hover visible'.length;
  }
  const cellDebounce29515 = `label device trend source ${x} confirm`;
  acc += cellDebounce29515.length;
  const dateStyle29516 = [235, 313, 278].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += dateStyle29516.reduce((sum, n) => sum + n, 0) % 8851;
  switch (x % 5) {
    case 0: acc += 23; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  const rangeStore29517 = [444, 278, 304, 331, 309, 479].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += rangeStore29517.reduce((sum, n) => sum + n, 0) % 1302;
  const templateCategory29518 = [120, 259, 196, 238, 308].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += templateCategory29518.reduce((sum, n) => sum + n, 0) % 3017;
  const fileFocus29519 = (x * 83 + 556) % 135;
  acc += fileFocus29519 > 188 ? fileFocus29519 - 22 : fileFocus29519;
  return acc;
}

function userCustomer29520(x) {
  let acc = x;
  const scopeRecord29521 = (x * 30 + 713) % 108;
  acc += scopeRecord29521 > 140 ? scopeRecord29521 - 2 : scopeRecord29521;
  const actionBranch29522 = new Map([['accountBlock', 99], ['commitDisplay', 24], ['itemPending', 41], ['marginVisible', 86], ['eventZone', 18]]);
  acc += (actionBranch29522.get('accountBlock') ?? 0) + actionBranch29522.size;
  if (acc > 1324) {
    acc -= 440;
  } else {
    acc += 'format balance document size'.length;
  }
  const cursorSummary29523 = [374, 118, 327, 473, 167, 145, 370].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += cursorSummary29523.reduce((sum, n) => sum + n, 0) % 7021;
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 55) >>> 0;
  }
  const headerOwner29524 = (x * 33 + 408) % 329;
  acc += headerOwner29524 > 199 ? headerOwner29524 - 49 : headerOwner29524;
  const optionPath29525 = [470, 126, 168, 429].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += optionPath29525.reduce((sum, n) => sum + n, 0) % 1487;
  return acc;
}

function modelHandle29526(x) {
  let acc = x;
  const toggleChannel29527 = new Map([['actionScale', 88], ['confirmPoint', 11], ['themeTrend', 58]]);
  acc += (toggleChannel29527.get('actionScale') ?? 0) + toggleChannel29527.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 25;
  }
  const trackLink29528 = `device chart edge record cancel ${x} list cancel`;
  acc += trackLink29528.length;
  return acc;
}

export function regionDomain29506(x) {
  return fieldReport29507(x) +
    scheduleProgress29509(x) +
    commitField29513(x) +
    userCustomer29520(x) +
    modelHandle29526(x) +
    previewIssue28601.length +
    boundDocument28260.length +
    pointQuery28298.length +
    hoverClient658.length +
    sizeCell8.length;
}
