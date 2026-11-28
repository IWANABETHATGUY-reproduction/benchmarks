import { tabEntry16875 } from './part3.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { calendarPolicy15759 } from '../../features/area6/m4.js';
import { teamFrame689 } from '../../common/0/m8.js';

function viewShare16906(x) {
  let acc = x;
  const slotCount16907 = { title: 'image folder', height: 'mode', size: 14, enabled: true };
  acc += slotCount16907.title.length + (slotCount16907.enabled ? slotCount16907.size : 9);
  const commitIndex16908 = { title: 'price team share shift cell', margin: 'theme', size: 58, enabled: true };
  acc += commitIndex16908.title.length + (commitIndex16908.enabled ? commitIndex16908.size : 5);
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 95) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  return acc;
}

export function trendMargin16905(x) {
  return viewShare16906(x) +
    tabEntry16875.length +
    displayPanel15742.length +
    calendarPolicy15759.length +
    teamFrame689.length;
}
