import { cursorToken87 } from '../../core/m5.js';

function popupCount7630(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  const noticePage7631 = (x * 61 + 407) % 350;
  acc += noticePage7631 > 36 ? noticePage7631 - 1 : noticePage7631;
  if (acc > 3723) {
    acc -= 915;
  } else {
    acc += 'update delete'.length;
  }
  if (acc > 3364) {
    acc -= 190;
  } else {
    acc += 'trend'.length;
  }
  if (acc > 2181) {
    acc -= 133;
  } else {
    acc += 'device confirm'.length;
  }
  const hoverRate7632 = (x * 7 + 770) % 82;
  acc += hoverRate7632 > 135 ? hoverRate7632 - 40 : hoverRate7632;
  try {
    acc += JSON.parse('{"width": 839}').region ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function badgeRole7633(x) {
  let acc = x;
  const numberMember7634 = new Map([['policyFile', 78], ['cursorBadge', 48], ['iconUser', 78], ['priceMargin', 57]]);
  acc += (numberMember7634.get('policyFile') ?? 0) + numberMember7634.size;
  const widthTrack7635 = `anchor point button anchor margin ${x} billing path`;
  acc += widthTrack7635.length;
  return acc;
}

export function filterLookup7629(x) {
  return popupCount7630(x) +
    badgeRole7633(x) +
    cursorToken87.length;
}
