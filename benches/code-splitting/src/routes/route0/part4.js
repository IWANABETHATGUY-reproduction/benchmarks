import { periodIssue5971 } from './part5.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { citySort2184 } from '../../common/2/m109.js';
import { auditLimit0 } from '../../core/m0.js';

function pagePicker5996(x) {
  let acc = x;
  const contactSample5997 = (x * 18 + 116) % 254;
  acc += contactSample5997 > 104 ? contactSample5997 - 12 : contactSample5997;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 12;
  }
  const noticeVersion5998 = { title: 'panel visible branch', active: 'marker', size: 43, enabled: false };
  acc += noticeVersion5998.title.length + (noticeVersion5998.enabled ? noticeVersion5998.size : 7);
  if (acc > 800) {
    acc -= 90;
  } else {
    acc += 'loader project total feature'.length;
  }
  const monthCheck5999 = [448, 176, 412, 430].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += monthCheck5999.reduce((sum, n) => sum + n, 0) % 1181;
  const mergeIndex6000 = { title: 'panel value update event color', plan: 'input', size: 56, enabled: true };
  acc += mergeIndex6000.title.length + (mergeIndex6000.enabled ? mergeIndex6000.size : 6);
  return acc;
}

function bannerWindow6001(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  const confirmMarker6002 = (x * 83 + 607) % 66;
  acc += confirmMarker6002 > 83 ? confirmMarker6002 - 2 : confirmMarker6002;
  const tagDialog6003 = new Map([['documentLink', 55], ['userIcon', 93], ['edgeFile', 22]]);
  acc += (tagDialog6003.get('documentLink') ?? 0) + tagDialog6003.size;
  if (acc > 3354) {
    acc -= 550;
  } else {
    acc += 'picker'.length;
  }
  switch (x % 4) {
    case 0: acc += 45; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  const viewApply6004 = { title: 'trend field schedule', channel: 'table', size: 21, enabled: false };
  acc += viewApply6004.title.length + (viewApply6004.enabled ? viewApply6004.size : 4);
  if (acc > 3054) {
    acc -= 417;
  } else {
    acc += 'margin footer size'.length;
  }
  return acc;
}

function cardDisplay6005(x) {
  let acc = x;
  if (acc > 2126) {
    acc -= 326;
  } else {
    acc += 'primary cluster range delta'.length;
  }
  const codeCustomer6006 = `folder template domain version ${x} timer email profile cursor anchor`;
  acc += codeCustomer6006.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 9 + x) % 31;
  }
  return acc;
}

function deltaEditor6007(x) {
  let acc = x;
  const tableMonth6008 = { title: 'trend file result caption period version', focus: 'issue', size: 44, enabled: true };
  acc += tableMonth6008.title.length + (tableMonth6008.enabled ? tableMonth6008.size : 1);
  switch (x % 5) {
    case 0: acc += 71; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  const errorUpdate6009 = { title: 'commit channel flag amount', order: 'report', size: 7, enabled: false };
  acc += errorUpdate6009.title.length + (errorUpdate6009.enabled ? errorUpdate6009.size : 1);
  if (acc > 630) {
    acc -= 456;
  } else {
    acc += 'message loader'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 31 + x) % 25;
  }
  return acc;
}

function userSection6010(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  return acc;
}

export function sortDocument5995(x) {
  return pagePicker5996(x) +
    bannerWindow6001(x) +
    cardDisplay6005(x) +
    deltaEditor6007(x) +
    userSection6010(x) +
    periodIssue5971.length +
    featureHistory5386.length +
    profileChart5404.length +
    citySort2184.length +
    auditLimit0.length;
}
