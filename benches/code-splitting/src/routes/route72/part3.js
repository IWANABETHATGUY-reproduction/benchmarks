import { emailMenu16237 } from './part4.js';
import { sampleDrawer16016 } from '../../features/area6/m24.js';
import { buttonAction15843 } from '../../features/area6/m12.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';

function editorFormat16278(x) {
  let acc = x;
  const featureList16279 = (x * 56 + 372) % 81;
  acc += featureList16279 > 9 ? featureList16279 - 43 : featureList16279;
  const toggleClose16280 = new Map([['statusCity', 41], ['quotaMargin', 84], ['markerField', 28], ['configTable', 90]]);
  acc += (toggleClose16280.get('statusCity') ?? 0) + toggleClose16280.size;
  const scheduleSheet16281 = `share result style parent ${x} row`;
  acc += scheduleSheet16281.length;
  if (acc > 2882) {
    acc -= 987;
  } else {
    acc += 'edge layout'.length;
  }
  try {
    acc += JSON.parse('{"range": 950}').check ?? 6;
  } catch {
    acc -= 1;
  }
  const recordBlock16282 = { title: 'group height visible order user', folder: 'balance', size: 24, enabled: false };
  acc += recordBlock16282.title.length + (recordBlock16282.enabled ? recordBlock16282.size : 6);
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 25;
  }
  if (acc > 4695) {
    acc -= 779;
  } else {
    acc += 'document section shadow'.length;
  }
  return acc;
}

function filterOrder16283(x) {
  let acc = x;
  const iconSearch16284 = { title: 'screen event', menu: 'sort', size: 6, enabled: true };
  acc += iconSearch16284.title.length + (iconSearch16284.enabled ? iconSearch16284.size : 7);
  const dateColor16285 = { title: 'apply card detail layout', address: 'review', size: 22, enabled: true };
  acc += dateColor16285.title.length + (dateColor16285.enabled ? dateColor16285.size : 2);
  try {
    acc += JSON.parse('{"address": 49}').calendar ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function menuHover16277(x) {
  return editorFormat16278(x) +
    filterOrder16283(x) +
    emailMenu16237.length +
    sampleDrawer16016.length +
    buttonAction15843.length +
    noticeStatus15708.length +
    displayPanel15742.length +
    cartCategory631.length;
}
