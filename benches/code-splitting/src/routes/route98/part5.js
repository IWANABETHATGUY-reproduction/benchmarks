import { storeTemplate19974 } from './part6.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { chartCart19225 } from '../../features/area8/m6.js';
import { shareDraft19304 } from '../../features/area8/m10.js';
import { auditLimit0 } from '../../core/m0.js';

function routePanel19983(x) {
  let acc = x;
  const parentRange19984 = new Map([['localeDocument', 58], ['previewProfile', 77], ['dataBranch', 30], ['clientRole', 4]]);
  acc += (parentRange19984.get('localeDocument') ?? 0) + parentRange19984.size;
  try {
    acc += JSON.parse('{"size": 25}').delete ?? 9;
  } catch {
    acc -= 1;
  }
  const templateResult19985 = new Map([['progressBranch', 45], ['codeStep', 41], ['dialogAction', 82], ['reportTeam', 32]]);
  acc += (templateResult19985.get('progressBranch') ?? 0) + templateResult19985.size;
  if (acc > 4161) {
    acc -= 679;
  } else {
    acc += 'scale panel cache flag'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 26;
  }
  return acc;
}

function vendorHeight19986(x) {
  let acc = x;
  const filterBorder19987 = new Map([['queryPicker', 67], ['pixelEntry', 13], ['formatExport', 38]]);
  acc += (filterBorder19987.get('queryPicker') ?? 0) + filterBorder19987.size;
  const spanShadow19988 = (x * 70 + 613) % 206;
  acc += spanShadow19988 > 130 ? spanShadow19988 - 18 : spanShadow19988;
  const threadHover19989 = { title: 'primary media', edge: 'audit', size: 30, enabled: false };
  acc += threadHover19989.title.length + (threadHover19989.enabled ? threadHover19989.size : 5);
  const reviewBound19990 = (x * 51 + 255) % 110;
  acc += reviewBound19990 > 154 ? reviewBound19990 - 30 : reviewBound19990;
  return acc;
}

function planTotal19991(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  try {
    acc += JSON.parse('{"context": 734}').tab ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const editorWidth19992 = { title: 'picker drawer mode margin title rate', border: 'button', size: 50, enabled: true };
  acc += editorWidth19992.title.length + (editorWidth19992.enabled ? editorWidth19992.size : 7);
  try {
    acc += JSON.parse('{"version": 459}').asset ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function cartTrend19982(x) {
  return routePanel19983(x) +
    vendorHeight19986(x) +
    planTotal19991(x) +
    storeTemplate19974.length +
    valueCode19200.length +
    optionStatus19139.length +
    chartCart19225.length +
    shareDraft19304.length +
    auditLimit0.length;
}
