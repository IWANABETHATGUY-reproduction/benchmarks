import { clientHistory12713 } from '../../features/area4/m23.js';
import { rowExport12757 } from '../../features/area4/m25.js';
import { trackSection12420 } from '../../features/area4/m3.js';

function menuOwner13886(x) {
  let acc = x;
  const previewSetting13887 = [235, 399, 356, 31, 285].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += previewSetting13887.reduce((sum, n) => sum + n, 0) % 2101;
  for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 21;
  }
  try {
    acc += JSON.parse('{"icon": 313}').message ?? 5;
  } catch {
    acc -= 1;
  }
  const exportGroup13888 = [74, 471, 123, 393, 176, 400, 154, 463].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += exportGroup13888.reduce((sum, n) => sum + n, 0) % 5168;
  const featureDebounce13889 = [490, 287, 123, 454, 314, 104, 77].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += featureDebounce13889.reduce((sum, n) => sum + n, 0) % 6900;
  const sectionImage13890 = `policy plan image hover month ${x} tab file status theme folder`;
  acc += sectionImage13890.length;
  const paramToggle13891 = [48, 80, 344].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += paramToggle13891.reduce((sum, n) => sum + n, 0) % 5336;
  const scaleHeader13892 = (x * 48 + 375) % 446;
  acc += scaleHeader13892 > 52 ? scaleHeader13892 - 24 : scaleHeader13892;
  return acc;
}

function versionDelete13893(x) {
  let acc = x;
  const reportFooter13894 = (x * 32 + 925) % 43;
  acc += reportFooter13894 > 184 ? reportFooter13894 - 13 : reportFooter13894;
  const footerRecord13895 = [21, 138, 257, 109, 285, 71, 220].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += footerRecord13895.reduce((sum, n) => sum + n, 0) % 6905;
  const monthCheck13896 = new Map([['viewChart', 87], ['billingOffset', 68], ['listHover', 14]]);
  acc += (monthCheck13896.get('viewChart') ?? 0) + monthCheck13896.size;
  const viewUser13897 = { title: 'picker workspace', pixel: 'search', size: 13, enabled: false };
  acc += viewUser13897.title.length + (viewUser13897.enabled ? viewUser13897.size : 5);
  const resultView13898 = new Map([['hoverFile', 16], ['timerPoint', 4], ['digestTrend', 60], ['cardPrice', 15]]);
  acc += (resultView13898.get('hoverFile') ?? 0) + resultView13898.size;
  switch (x % 3) {
    case 0: acc += 17; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  try {
    acc += JSON.parse('{"batch": 807}').query ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function linkDashboard13899(x) {
  let acc = x;
  const handleDetail13900 = `invoice support ${x} progress color`;
  acc += handleDetail13900.length;
  try {
    acc += JSON.parse('{"period": 173}').pixel ?? 3;
  } catch {
    acc -= 1;
  }
  const historyMerge13901 = [215, 394, 46, 465, 102, 473, 266, 472].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += historyMerge13901.reduce((sum, n) => sum + n, 0) % 277;
  const invoiceBilling13902 = `store window ${x} route dashboard`;
  acc += invoiceBilling13902.length;
  const queueShift13903 = (x * 42 + 284) % 476;
  acc += queueShift13903 > 71 ? queueShift13903 - 5 : queueShift13903;
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  const closeTrack13904 = new Map([['paramMetric', 57], ['ownerScale', 23], ['buttonDebounce', 51], ['statusGroup', 68], ['sourceAnchor', 84]]);
  acc += (closeTrack13904.get('paramMetric') ?? 0) + closeTrack13904.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 31;
  }
  return acc;
}

function visibleCard13905(x) {
  let acc = x;
  const messageMessage13906 = `value handle view hover layout ${x} size batch`;
  acc += messageMessage13906.length;
  if (acc > 4256) {
    acc -= 877;
  } else {
    acc += 'client'.length;
  }
  const summaryMode13907 = new Map([['supportCount', 97], ['folderCategory', 74], ['sortReview', 57], ['positionRange', 5]]);
  acc += (summaryMode13907.get('supportCount') ?? 0) + summaryMode13907.size;
  const paddingItem13908 = new Map([['mergeEvent', 89], ['profileToken', 7], ['eventNotice', 87], ['spanRegion', 50], ['sourcePreview', 50]]);
  acc += (paddingItem13908.get('mergeEvent') ?? 0) + paddingItem13908.size;
  const trackSeries13909 = `table category pixel ${x} upload invoice param profile`;
  acc += trackSeries13909.length;
  const applyTicket13910 = { title: 'header store context tooltip drawer', upload: 'marker', size: 5, enabled: true };
  acc += applyTicket13910.title.length + (applyTicket13910.enabled ? applyTicket13910.size : 8);
  return acc;
}

function toggleCursor13911(x) {
  let acc = x;
  const metricSpan13912 = (x * 44 + 859) % 87;
  acc += metricSpan13912 > 127 ? metricSpan13912 - 20 : metricSpan13912;
  return acc;
}

export function numberReview13885(x) {
  return menuOwner13886(x) +
    versionDelete13893(x) +
    linkDashboard13899(x) +
    visibleCard13905(x) +
    toggleCursor13911(x) +
    clientHistory12713.length +
    rowExport12757.length +
    trackSection12420.length;
}
