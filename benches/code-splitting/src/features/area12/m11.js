import { reviewWidth26444 } from './m2.js';
import { headerQuery26418 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';
import { cancelAction846 } from '../../common/0/m17.js';

function marginBuffer26656(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 12;
  }
  const lookupHeader26657 = { title: 'badge event field order', query: 'sheet', size: 25, enabled: true };
  acc += lookupHeader26657.title.length + (lookupHeader26657.enabled ? lookupHeader26657.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 71 + x) % 15;
  }
  const ruleHeader26658 = { title: 'menu chart invoice', contact: 'date', size: 13, enabled: false };
  acc += ruleHeader26658.title.length + (ruleHeader26658.enabled ? ruleHeader26658.size : 4);
  const tableTooltip26659 = (x * 27 + 774) % 160;
  acc += tableTooltip26659 > 64 ? tableTooltip26659 - 14 : tableTooltip26659;
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 16;
  }
  if (acc > 874) {
    acc -= 959;
  } else {
    acc += 'collapse'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 9;
  }
  return acc;
}

function stepCursor26660(x) {
  let acc = x;
  const statusMetric26661 = (x * 58 + 679) % 126;
  acc += statusMetric26661 > 161 ? statusMetric26661 - 50 : statusMetric26661;
  const itemList26662 = `issue issue upload badge ${x} field audit header export panel`;
  acc += itemList26662.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 17;
  }
  const cacheUpload26663 = (x * 18 + 453) % 357;
  acc += cacheUpload26663 > 86 ? cacheUpload26663 - 10 : cacheUpload26663;
  const sectionSummary26664 = `table stream ${x} account delete date`;
  acc += sectionSummary26664.length;
  try {
    acc += JSON.parse('{"contact": 882}').icon ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function contactFilter26655(x) {
  return marginBuffer26656(x) +
    stepCursor26660(x) +
    reviewWidth26444.length +
    headerQuery26418.length +
    expandFeature24.length +
    cancelAction846.length;
}
