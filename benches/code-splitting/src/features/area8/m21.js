import { optionStatus19139 } from './m0.js';
import { cursorToken87 } from '../../core/m5.js';

function valueContent19480(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 53; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const shareDebounce19481 = new Map([['regionRule', 99], ['categoryClient', 47], ['ownerTask', 54], ['buttonApply', 34], ['noticeEvent', 80]]);
  acc += (shareDebounce19481.get('regionRule') ?? 0) + shareDebounce19481.size;
  const quotaPlan19482 = [318, 198, 155, 388, 259, 408, 211, 424].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += quotaPlan19482.reduce((sum, n) => sum + n, 0) % 2419;
  const previewCustomer19483 = new Map([['edgeApply', 79], ['requestPlan', 96], ['stepIndex', 70], ['styleLocale', 95]]);
  acc += (previewCustomer19483.get('edgeApply') ?? 0) + previewCustomer19483.size;
  if (acc > 4278) {
    acc -= 530;
  } else {
    acc += 'thread'.length;
  }
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  const limitDelete19484 = `frame merge ${x} active primary`;
  acc += limitDelete19484.length;
  return acc;
}

function issueVendor19485(x) {
  let acc = x;
  const projectBranch19486 = (x * 46 + 333) % 337;
  acc += projectBranch19486 > 182 ? projectBranch19486 - 7 : projectBranch19486;
  const spanCache19487 = `source member limit domain folder ${x} expand upload schedule model setting`;
  acc += spanCache19487.length;
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  try {
    acc += JSON.parse('{"menu": 482}').caption ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 4306) {
    acc -= 190;
  } else {
    acc += 'message'.length;
  }
  const deltaInvoice19488 = { title: 'layout offset', drawer: 'edge', size: 58, enabled: false };
  acc += deltaInvoice19488.title.length + (deltaInvoice19488.enabled ? deltaInvoice19488.size : 2);
  return acc;
}

export function groupQuota19479(x) {
  return valueContent19480(x) +
    issueVendor19485(x) +
    optionStatus19139.length +
    cursorToken87.length;
}
