import { sizeCell8 } from '../../core/m1.js';
import { countComment139 } from '../../core/m9.js';

function scopeField931(x) {
  let acc = x;
  const tabBalance932 = (x * 45 + 935) % 57;
  acc += tabBalance932 > 90 ? tabBalance932 - 36 : tabBalance932;
  const sizeAddress933 = [90, 363, 156, 353].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += sizeAddress933.reduce((sum, n) => sum + n, 0) % 1778;
  const projectContext934 = new Map([['childEmail', 59], ['roleTeam', 91], ['summaryMetric', 73], ['batchClose', 58]]);
  acc += (projectContext934.get('childEmail') ?? 0) + projectContext934.size;
  const userPending935 = { title: 'period close month display menu', width: 'progress', size: 31, enabled: true };
  acc += userPending935.title.length + (userPending935.enabled ? userPending935.size : 5);
  const entryIssue936 = `timer focus frame ${x} debounce`;
  acc += entryIssue936.length;
  if (acc > 3996) {
    acc -= 955;
  } else {
    acc += 'client vendor height'.length;
  }
  const metricActive937 = [147, 93, 160, 48, 64, 490].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += metricActive937.reduce((sum, n) => sum + n, 0) % 6699;
  const layoutApply938 = `delete result user ${x} category primary field format digest`;
  acc += layoutApply938.length;
  const collapseCustomer939 = (x * 73 + 440) % 92;
  acc += collapseCustomer939 > 17 ? collapseCustomer939 - 29 : collapseCustomer939;
  return acc;
}

function loaderMenu940(x) {
  let acc = x;
  const styleProfile941 = { title: 'action member flag', stream: 'flag', size: 52, enabled: false };
  acc += styleProfile941.title.length + (styleProfile941.enabled ? styleProfile941.size : 1);
  if (acc > 3461) {
    acc -= 901;
  } else {
    acc += 'project'.length;
  }
  const groupList942 = (x * 86 + 241) % 221;
  acc += groupList942 > 149 ? groupList942 - 14 : groupList942;
  const supportCache943 = new Map([['pathCard', 15], ['flagExport', 99], ['digestCode', 91], ['rangeSchedule', 85], ['featurePixel', 44]]);
  acc += (supportCache943.get('pathCard') ?? 0) + supportCache943.size;
  const screenLimit944 = [317, 434, 333, 142, 483].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += screenLimit944.reduce((sum, n) => sum + n, 0) % 4768;
  const storeField945 = [36, 160, 208, 201].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += storeField945.reduce((sum, n) => sum + n, 0) % 3864;
  return acc;
}

export function formatStyle930(x) {
  return scopeField931(x) +
    loaderMenu940(x) +
    sizeCell8.length +
    countComment139.length;
}
