import { eventLookup291 } from '../../core/m17.js';

function pageLocale2500(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 24;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 11;
  }
  try {
    acc += JSON.parse('{"report": 845}').pixel ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function threadView2499(x) {
  return pageLocale2500(x) +
    eventLookup291.length;
}
