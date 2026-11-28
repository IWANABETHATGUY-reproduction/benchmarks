import { contentStream30970 } from './part2.js';
import { borderUpload30092 } from '../../features/area14/m16.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';

function eventLayout30978(x) {
  let acc = x;
  const templateFilter30979 = `panel month record drawer ${x} visible scale position code`;
  acc += templateFilter30979.length;
  const contactError30980 = (x * 45 + 137) % 443;
  acc += contactError30980 > 77 ? contactError30980 - 39 : contactError30980;
  switch (x % 5) {
    case 0: acc += 22; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  const pathCancel30981 = `config color dialog ${x} dialog handle draft size payment`;
  acc += pathCancel30981.length;
  try {
    acc += JSON.parse('{"score": 116}').document ?? 2;
  } catch {
    acc -= 1;
  }
  const trackContact30982 = { title: 'timer month', sheet: 'folder', size: 8, enabled: true };
  acc += trackContact30982.title.length + (trackContact30982.enabled ? trackContact30982.size : 4);
  return acc;
}

function draftTooltip30983(x) {
  let acc = x;
  const toggleLocale30984 = (x * 71 + 471) % 406;
  acc += toggleLocale30984 > 34 ? toggleLocale30984 - 26 : toggleLocale30984;
  const pricePixel30985 = { title: 'comment cursor border', value: 'batch', size: 42, enabled: true };
  acc += pricePixel30985.title.length + (pricePixel30985.enabled ? pricePixel30985.size : 8);
  return acc;
}

export function tabPanel30977(x) {
  return eventLayout30978(x) +
    draftTooltip30983(x) +
    contentStream30970.length +
    borderUpload30092.length +
    dialogTooltip29882.length;
}
