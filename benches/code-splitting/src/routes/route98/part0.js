import { handleTheme20102 } from './part1.js';
import { actionPadding19310 } from '../../features/area8/m11.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { requestTooltip19213 } from '../../features/area8/m5.js';
import { cursorToken87 } from '../../core/m5.js';

function sizeScreen20123(x) {
  let acc = x;
  const contactItem20124 = `member field badge detail ${x} title`;
  acc += contactItem20124.length;
  const periodTab20125 = (x * 46 + 118) % 411;
  acc += periodTab20125 > 111 ? periodTab20125 - 19 : periodTab20125;
  const shareStyle20126 = new Map([['mergeScope', 67], ['profilePrimary', 42]]);
  acc += (shareStyle20126.get('mergeScope') ?? 0) + shareStyle20126.size;
  try {
    acc += JSON.parse('{"screen": 29}').issue ?? 1;
  } catch {
    acc -= 1;
  }
  const countQuery20127 = [250, 208, 158, 476, 378, 466, 219].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += countQuery20127.reduce((sum, n) => sum + n, 0) % 8184;
  const titleCode20128 = { title: 'batch apply pending editor', table: 'draft', size: 10, enabled: true };
  acc += titleCode20128.title.length + (titleCode20128.enabled ? titleCode20128.size : 3);
  const mergeSheet20129 = (x * 81 + 900) % 146;
  acc += mergeSheet20129 > 80 ? mergeSheet20129 - 24 : mergeSheet20129;
  const queryParam20130 = { title: 'sort ticket data anchor', primary: 'amount', size: 5, enabled: false };
  acc += queryParam20130.title.length + (queryParam20130.enabled ? queryParam20130.size : 9);
  return acc;
}

export function slotTicket20122(x) {
  return sizeScreen20123(x) +
    handleTheme20102.length +
    actionPadding19310.length +
    optionStatus19139.length +
    displayThread19180.length +
    requestTooltip19213.length +
    cursorToken87.length;
}
