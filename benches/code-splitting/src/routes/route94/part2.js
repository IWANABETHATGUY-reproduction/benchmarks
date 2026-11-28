import { stepCount18980 } from './part3.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { deltaPage18072 } from '../../features/area7/m32.js';
import { footerUpdate17591 } from '../../features/area7/m6.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function marginPicker18986(x) {
  let acc = x;
  const scaleMode18987 = (x * 34 + 357) % 405;
  acc += scaleMode18987 > 178 ? scaleMode18987 - 43 : scaleMode18987;
  const flagBanner18988 = { title: 'order preview span pixel', owner: 'step', size: 64, enabled: false };
  acc += flagBanner18988.title.length + (flagBanner18988.enabled ? flagBanner18988.size : 7);
  if (acc > 725) {
    acc -= 989;
  } else {
    acc += 'drawer hidden'.length;
  }
  const contentDomain18989 = new Map([['featureSummary', 71], ['dialogCount', 44], ['checkContact', 46]]);
  acc += (contentDomain18989.get('featureSummary') ?? 0) + contentDomain18989.size;
  return acc;
}

function fileStyle18990(x) {
  let acc = x;
  const domainSource18991 = `media section ${x} calendar`;
  acc += domainSource18991.length;
  const hoverStore18992 = new Map([['trackParam', 81], ['lookupRate', 66], ['reportPrice', 71], ['footerDate', 33]]);
  acc += (hoverStore18992.get('trackParam') ?? 0) + hoverStore18992.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 29;
  }
  if (acc > 775) {
    acc -= 455;
  } else {
    acc += 'route option check'.length;
  }
  const bannerRate18993 = `folder expand window ${x} option email shadow`;
  acc += bannerRate18993.length;
  return acc;
}

export function customerHeight18985(x) {
  return marginPicker18986(x) +
    fileStyle18990(x) +
    stepCount18980.length +
    templateRow17466.length +
    deltaPage18072.length +
    footerUpdate17591.length +
    screenAnchor645.length;
}
