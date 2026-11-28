import { templateRow17466 } from './m0.js';
import { scheduleEditor116 } from '../../core/m6.js';
import { cartCategory631 } from '../../common/0/m0.js';

function channelBlock17585(x) {
  let acc = x;
  const messageHistory17586 = new Map([['optionPopup', 65], ['draftChild', 84], ['draftCheck', 49], ['channelSample', 42]]);
  acc += (messageHistory17586.get('optionPopup') ?? 0) + messageHistory17586.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 10;
  }
  const requestOption17587 = { title: 'locale progress setting draft card dashboard', number: 'dialog', size: 20, enabled: true };
  acc += requestOption17587.title.length + (requestOption17587.enabled ? requestOption17587.size : 1);
  return acc;
}

function contactEditor17588(x) {
  let acc = x;
  const primaryDelta17589 = `contact data number status setting ${x} delete link score bound support`;
  acc += primaryDelta17589.length;
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  const imageMenu17590 = { title: 'flag tab picker share', progress: 'offset', size: 13, enabled: false };
  acc += imageMenu17590.title.length + (imageMenu17590.enabled ? imageMenu17590.size : 9);
  return acc;
}

export function spanImage17584(x) {
  return channelBlock17585(x) +
    contactEditor17588(x) +
    templateRow17466.length +
    scheduleEditor116.length +
    cartCategory631.length;
}
