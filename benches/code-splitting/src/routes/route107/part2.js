import { sampleFooter21178 } from './part3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { popupCluster19293 } from '../../features/area8/m9.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { storePrice19230 } from '../../features/area8/m7.js';
import { assetDelete2313 } from '../../common/2/m114.js';

function themeGroup21183(x) {
  let acc = x;
  const headerAudit21184 = `apply ${x} quota icon task draft image`;
  acc += headerAudit21184.length;
  const updateEntry21185 = { title: 'content index', param: 'rate', size: 55, enabled: true };
  acc += updateEntry21185.title.length + (updateEntry21185.enabled ? updateEntry21185.size : 4);
  if (acc > 3801) {
    acc -= 378;
  } else {
    acc += 'zone'.length;
  }
  if (acc > 101) {
    acc -= 488;
  } else {
    acc += 'theme batch'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 14;
  }
  try {
    acc += JSON.parse('{"delete": 239}').close ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"setting": 897}').parent ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function previewPath21186(x) {
  let acc = x;
  const tagShadow21187 = new Map([['resultPanel', 60], ['modalSample', 74], ['tagOption', 45]]);
  acc += (tagShadow21187.get('resultPanel') ?? 0) + tagShadow21187.size;
  const imageMerge21188 = (x * 21 + 951) % 473;
  acc += imageMerge21188 > 191 ? imageMerge21188 - 24 : imageMerge21188;
  return acc;
}

export function mediaNotice21182(x) {
  return themeGroup21183(x) +
    previewPath21186(x) +
    sampleFooter21178.length +
    optionStatus19139.length +
    popupCluster19293.length +
    emailClient19155.length +
    storePrice19230.length +
    assetDelete2313.length;
}
