import { headerQuery26418 } from './m0.js';
import { optionEdge69 } from '../../core/m4.js';

function listRecord26838(x) {
  let acc = x;
  const supportWidth26839 = (x * 78 + 357) % 13;
  acc += supportWidth26839 > 62 ? supportWidth26839 - 22 : supportWidth26839;
  const categoryPlan26840 = { title: 'upload domain status quota quota', support: 'zone', size: 10, enabled: false };
  acc += categoryPlan26840.title.length + (categoryPlan26840.enabled ? categoryPlan26840.size : 7);
  const queueLink26841 = { title: 'source icon history delete cancel', panel: 'report', size: 9, enabled: true };
  acc += queueLink26841.title.length + (queueLink26841.enabled ? queueLink26841.size : 6);
  return acc;
}

function marginStream26842(x) {
  let acc = x;
  const rateOption26843 = [128, 165, 132, 481, 427, 392, 109, 106].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += rateOption26843.reduce((sum, n) => sum + n, 0) % 5666;
  const rateInvoice26844 = `filter vendor image ${x} amount`;
  acc += rateInvoice26844.length;
  if (acc > 909) {
    acc -= 473;
  } else {
    acc += 'support'.length;
  }
  const layoutExport26845 = `document ticket select ${x} record schedule context scale source`;
  acc += layoutExport26845.length;
  const selectMonth26846 = { title: 'message workspace cache pending', customer: 'template', size: 48, enabled: false };
  acc += selectMonth26846.title.length + (selectMonth26846.enabled ? selectMonth26846.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 10;
  }
  return acc;
}

function trendSchedule26847(x) {
  let acc = x;
  const buttonPayment26848 = (x * 83 + 500) % 219;
  acc += buttonPayment26848 > 176 ? buttonPayment26848 - 36 : buttonPayment26848;
  const sampleRecord26849 = { title: 'review payment target status', timer: 'source', size: 15, enabled: false };
  acc += sampleRecord26849.title.length + (sampleRecord26849.enabled ? sampleRecord26849.size : 5);
  if (acc > 1244) {
    acc -= 718;
  } else {
    acc += 'email locale address query'.length;
  }
  const headerPlan26850 = { title: 'cell range theme row', column: 'pixel', size: 4, enabled: false };
  acc += headerPlan26850.title.length + (headerPlan26850.enabled ? headerPlan26850.size : 4);
  const errorCell26851 = new Map([['workspaceStep', 45], ['valueTicket', 52], ['batchPath', 32]]);
  acc += (errorCell26851.get('workspaceStep') ?? 0) + errorCell26851.size;
  return acc;
}

function shareMetric26852(x) {
  let acc = x;
  const reportFocus26853 = `close ${x} check config block entry display`;
  acc += reportFocus26853.length;
  const frameAsset26854 = { title: 'branch report', plan: 'feature', size: 56, enabled: false };
  acc += frameAsset26854.title.length + (frameAsset26854.enabled ? frameAsset26854.size : 9);
  switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 88) >>> 0;
  }
  const entryFeature26855 = { title: 'branch issue record cursor delta', share: 'rate', size: 5, enabled: false };
  acc += entryFeature26855.title.length + (entryFeature26855.enabled ? entryFeature26855.size : 3);
  return acc;
}

export function activeRule26837(x) {
  return listRecord26838(x) +
    marginStream26842(x) +
    trendSchedule26847(x) +
    shareMetric26852(x) +
    headerQuery26418.length +
    optionEdge69.length;
}
