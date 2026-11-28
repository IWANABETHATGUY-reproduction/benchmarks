import { sizeStream16996 } from './part0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function markerMargin17017(x) {
  let acc = x;
  const storeBorder17018 = { title: 'visible column media tag debounce', modal: 'count', size: 31, enabled: false };
  acc += storeBorder17018.title.length + (storeBorder17018.enabled ? storeBorder17018.size : 9);
  const editorQuota17019 = [41, 153, 23, 475].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += editorQuota17019.reduce((sum, n) => sum + n, 0) % 1270;
  const issueContact17020 = new Map([['confirmIssue', 4], ['actionImage', 70], ['regionMerge', 14], ['spanShift', 27], ['groupSeries', 84]]);
  acc += (issueContact17020.get('confirmIssue') ?? 0) + issueContact17020.size;
  try {
    acc += JSON.parse('{"number": 563}').category ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 3802) {
    acc -= 361;
  } else {
    acc += 'popup'.length;
  }
  const branchDelta17021 = `commit workspace ${x} schedule status`;
  acc += branchDelta17021.length;
  return acc;
}

export function requestSchedule17016(x) {
  return markerMargin17017(x) +
    sizeStream16996.length +
    scheduleEditor116.length;
}

export default function render(x) {
  return requestSchedule17016(x);
}
