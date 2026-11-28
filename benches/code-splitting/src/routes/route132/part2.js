import { pointBanner25244 } from './part3.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { panelContent24720 } from '../../features/area11/m9.js';
import { columnScale767 } from '../../common/0/m13.js';

function resultLookup25295(x) {
  let acc = x;
  const cellExport25296 = [463, 305, 480].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += cellExport25296.reduce((sum, n) => sum + n, 0) % 1110;
  const priceValue25297 = { title: 'header amount check dialog document', position: 'span', size: 63, enabled: false };
  acc += priceValue25297.title.length + (priceValue25297.enabled ? priceValue25297.size : 3);
  const issueCache25298 = `loader ${x} request sheet history`;
  acc += issueCache25298.length;
  const primaryDialog25299 = (x * 16 + 468) % 51;
  acc += primaryDialog25299 > 77 ? primaryDialog25299 - 7 : primaryDialog25299;
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 29;
  }
  const modeHover25300 = (x * 10 + 571) % 482;
  acc += modeHover25300 > 33 ? modeHover25300 - 5 : modeHover25300;
  return acc;
}

function menuFocus25301(x) {
  let acc = x;
  if (acc > 2946) {
    acc -= 734;
  } else {
    acc += 'banner'.length;
  }
  const summaryRole25302 = new Map([['paramEntry', 20], ['formatTimer', 0]]);
  acc += (summaryRole25302.get('paramEntry') ?? 0) + summaryRole25302.size;
  const checkDrawer25303 = `sample pending payment ${x} history config`;
  acc += checkDrawer25303.length;
  const fieldSource25304 = (x * 39 + 778) % 45;
  acc += fieldSource25304 > 28 ? fieldSource25304 - 44 : fieldSource25304;
  return acc;
}

function actionAmount25305(x) {
  let acc = x;
  const debounceCommit25306 = { title: 'entry series version', ticket: 'score', size: 30, enabled: true };
  acc += debounceCommit25306.title.length + (debounceCommit25306.enabled ? debounceCommit25306.size : 5);
  const listInvoice25307 = new Map([['panelDrawer', 81], ['supportUpdate', 6]]);
  acc += (listInvoice25307.get('panelDrawer') ?? 0) + listInvoice25307.size;
  try {
    acc += JSON.parse('{"height": 335}').loader ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function sessionCancel25294(x) {
  return resultLookup25295(x) +
    menuFocus25301(x) +
    actionAmount25305(x) +
    pointBanner25244.length +
    taskQuota24627.length +
    panelContent24720.length +
    columnScale767.length;
}
