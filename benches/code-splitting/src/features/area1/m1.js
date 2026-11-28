import { paymentIcon7330 } from './m0.js';
import { layoutMargin119 } from '../../core/m7.js';

function scopeMerge7341(x) {
  let acc = x;
  const shiftPrice7342 = (x * 83 + 709) % 114;
  acc += shiftPrice7342 > 175 ? shiftPrice7342 - 41 : shiftPrice7342;
  try {
    acc += JSON.parse('{"zone": 523}').column ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"workspace": 540}').label ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 22;
  }
  const visibleDelta7343 = new Map([['marginHeight', 97], ['routeImage', 34], ['windowBlock', 94]]);
  acc += (visibleDelta7343.get('marginHeight') ?? 0) + visibleDelta7343.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 29;
  }
  const batchAsset7344 = `sample tag code screen ${x} score zone shift quota padding`;
  acc += batchAsset7344.length;
  const menuWindow7345 = `marker vendor number field footer ${x} icon address notice`;
  acc += menuWindow7345.length;
  switch (x % 5) {
    case 0: acc += 96; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  return acc;
}

function fileHistory7346(x) {
  let acc = x;
  if (acc > 4702) {
    acc -= 528;
  } else {
    acc += 'image flag zone'.length;
  }
  const priceImage7347 = [48, 18, 357, 343].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += priceImage7347.reduce((sum, n) => sum + n, 0) % 4761;
  const previewPolicy7348 = `email row ${x} track`;
  acc += previewPolicy7348.length;
  try {
    acc += JSON.parse('{"project": 627}').owner ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 90; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  return acc;
}

function invoiceFrame7349(x) {
  let acc = x;
  const codeZone7350 = (x * 52 + 835) % 387;
  acc += codeZone7350 > 103 ? codeZone7350 - 45 : codeZone7350;
  const monthMarker7351 = (x * 47 + 240) % 217;
  acc += monthMarker7351 > 75 ? monthMarker7351 - 27 : monthMarker7351;
  switch (x % 3) {
    case 0: acc += 94; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  if (acc > 2805) {
    acc -= 312;
  } else {
    acc += 'size project edge'.length;
  }
  return acc;
}

export function windowStore7340(x) {
  return scopeMerge7341(x) +
    fileHistory7346(x) +
    invoiceFrame7349(x) +
    paymentIcon7330.length +
    layoutMargin119.length;
}
