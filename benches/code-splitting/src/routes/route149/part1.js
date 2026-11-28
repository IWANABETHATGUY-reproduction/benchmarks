import { cursorParent27632 } from './part2.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { progressPayment26708 } from '../../features/area12/m16.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { inputValue2623 } from '../../common/2/m137.js';

function deltaParam27640(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 28;
  }
  const ruleScope27641 = [377, 460, 207, 447].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += ruleScope27641.reduce((sum, n) => sum + n, 0) % 7396;
  const issueUpload27642 = new Map([['pendingFocus', 68], ['limitCell', 31], ['sourceQuery', 8], ['noticeRegion', 13]]);
  acc += (issueUpload27642.get('pendingFocus') ?? 0) + issueUpload27642.size;
  const anchorError27643 = new Map([['tagDetail', 19], ['editorPicker', 84]]);
  acc += (anchorError27643.get('tagDetail') ?? 0) + anchorError27643.size;
  try {
    acc += JSON.parse('{"bound": 622}').client ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 23;
  }
  try {
    acc += JSON.parse('{"expand": 938}').target ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function focusOption27644(x) {
  let acc = x;
  if (acc > 2555) {
    acc -= 389;
  } else {
    acc += 'locale buffer timer'.length;
  }
  try {
    acc += JSON.parse('{"debounce": 866}').rule ?? 8;
  } catch {
    acc -= 1;
  }
  const branchError27645 = (x * 67 + 930) % 137;
  acc += branchError27645 > 104 ? branchError27645 - 49 : branchError27645;
  const searchMonth27646 = `dialog queue toggle path ${x} client pixel size badge`;
  acc += searchMonth27646.length;
  const scopePixel27647 = [388, 309, 202, 300, 452, 39, 404].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += scopePixel27647.reduce((sum, n) => sum + n, 0) % 8820;
  for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 30;
  }
  if (acc > 238) {
    acc -= 794;
  } else {
    acc += 'merge'.length;
  }
  return acc;
}

export function modeTooltip27639(x) {
  return deltaParam27640(x) +
    focusOption27644(x) +
    cursorParent27632.length +
    headerQuery26418.length +
    progressPayment26708.length +
    indexSize26431.length +
    inputValue2623.length;
}
