import { screenCheck26220 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';
import { confirmSlot53 } from '../../core/m3.js';

function categorySearch26228(x) {
  let acc = x;
  const errorLocale26229 = (x * 59 + 878) % 63;
  acc += errorLocale26229 > 54 ? errorLocale26229 - 20 : errorLocale26229;
  const buttonCaption26230 = (x * 66 + 455) % 242;
  acc += buttonCaption26230 > 123 ? buttonCaption26230 - 40 : buttonCaption26230;
  const handleRate26231 = { title: 'value cell', commit: 'screen', size: 32, enabled: true };
  acc += handleRate26231.title.length + (handleRate26231.enabled ? handleRate26231.size : 7);
  return acc;
}

function planMedia26232(x) {
  let acc = x;
  const screenSummary26233 = new Map([['themeCard', 54], ['indexPoint', 78]]);
  acc += (screenSummary26233.get('themeCard') ?? 0) + screenSummary26233.size;
  if (acc > 4069) {
    acc -= 890;
  } else {
    acc += 'role commit chart audit'.length;
  }
  const frameScope26234 = `track toggle ${x} team metric progress`;
  acc += frameScope26234.length;
  const themeBranch26235 = `block ${x} image team cell`;
  acc += themeBranch26235.length;
  return acc;
}

export function optionNotice26227(x) {
  return categorySearch26228(x) +
    planMedia26232(x) +
    screenCheck26220.length +
    cursorToken87.length +
    confirmSlot53.length;
}

export default function render(x) {
  return optionNotice26227(x);
}
