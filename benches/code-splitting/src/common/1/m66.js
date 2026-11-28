import { popupSeries438 } from '../../core/m28.js';
import { cartCategory631 } from '../0/m0.js';

function layoutPopup1503(x) {
  let acc = x;
  const streamClient1504 = (x * 66 + 678) % 35;
  acc += streamClient1504 > 23 ? streamClient1504 - 3 : streamClient1504;
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 28;
  }
  const imageOption1505 = (x * 49 + 755) % 230;
  acc += imageOption1505 > 167 ? imageOption1505 - 48 : imageOption1505;
  if (acc > 3010) {
    acc -= 938;
  } else {
    acc += 'loader scope city'.length;
  }
  const paddingAddress1506 = new Map([['iconOwner', 79], ['styleCalendar', 4]]);
  acc += (paddingAddress1506.get('iconOwner') ?? 0) + paddingAddress1506.size;
  if (acc > 954) {
    acc -= 466;
  } else {
    acc += 'tag'.length;
  }
  return acc;
}

export function primaryStatus1502(x) {
  return layoutPopup1503(x) +
    popupSeries438.length +
    cartCategory631.length;
}
