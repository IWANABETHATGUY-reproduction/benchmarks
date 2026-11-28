import { issueSheet520 } from '../../core/m33.js';

function pointHover9555(x) {
  let acc = x;
  const cardMedia9556 = `banner ${x} billing`;
  acc += cardMedia9556.length;
  const cardSupport9557 = new Map([['paddingContent', 34], ['fieldChannel', 44], ['totalFrame', 0]]);
  acc += (cardSupport9557.get('paddingContent') ?? 0) + cardSupport9557.size;
  switch (x % 5) {
    case 0: acc += 50; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  if (acc > 780) {
    acc -= 435;
  } else {
    acc += 'range panel confirm delta'.length;
  }
  return acc;
}

export function ticketThread9554(x) {
  return pointHover9555(x) +
    issueSheet520.length;
}
