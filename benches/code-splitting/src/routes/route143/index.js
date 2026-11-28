import { progressHeight26402 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';
import { optionEdge69 } from '../../core/m4.js';

class CalendarHeight26410 {
  constructor(x) {
    this.x = x;
  }
  blockPicker() {
    const x = this.x;
    let acc = x;
    const tablePoint26411 = (x * 22 + 531) % 387;
  acc += tablePoint26411 > 74 ? tablePoint26411 - 45 : tablePoint26411;
    acc += this.issueScale();
    acc += this.streamStyle();
    return acc;
  }
  issueScale() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"shift": 623}').cart ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  streamStyle() {
    const x = this.x;
    let acc = x;
    const errorAmount26412 = `preview param task support price ${x} date item progress`;
  acc += errorAmount26412.length;
    return acc;
  }
}

function sizeFile26413(x) {
  let acc = x;
  if (acc > 2043) {
    acc -= 248;
  } else {
    acc += 'issue card digest'.length;
  }
  if (acc > 545) {
    acc -= 627;
  } else {
    acc += 'caption block'.length;
  }
  if (acc > 3453) {
    acc -= 694;
  } else {
    acc += 'target button row token'.length;
  }
  const mergeStream26414 = [331, 460, 385, 362, 210, 96, 382, 217].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += mergeStream26414.reduce((sum, n) => sum + n, 0) % 3463;
  const deviceFooter26415 = (x * 94 + 324) % 221;
  acc += deviceFooter26415 > 72 ? deviceFooter26415 - 49 : deviceFooter26415;
  return acc;
}

function supportFile26416(x) {
  let acc = x;
  const metricVisible26417 = { title: 'locale toggle', scale: 'period', size: 30, enabled: true };
  acc += metricVisible26417.title.length + (metricVisible26417.enabled ? metricVisible26417.size : 3);
  return acc;
}

export function focusLocale26409(x) {
  return new CalendarHeight26410(x).blockPicker() +
    sizeFile26413(x) +
    supportFile26416(x) +
    progressHeight26402.length +
    cursorToken87.length +
    optionEdge69.length;
}

export default function render(x) {
  return focusLocale26409(x);
}
