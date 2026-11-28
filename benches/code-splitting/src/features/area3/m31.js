import { searchMessage11096 } from './m29.js';
import { optionEdge69 } from '../../core/m4.js';

function billingEditor11111(x) {
  let acc = x;
  if (acc > 3239) {
    acc -= 907;
  } else {
    acc += 'apply billing'.length;
  }
  if (acc > 4396) {
    acc -= 276;
  } else {
    acc += 'message window'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 17;
  }
  const rowSection11112 = `price step count track sort ${x} amount session panel`;
  acc += rowSection11112.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 30;
  }
  try {
    acc += JSON.parse('{"span": 953}').locale ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 3314) {
    acc -= 373;
  } else {
    acc += 'chart'.length;
  }
  try {
    acc += JSON.parse('{"branch": 439}').filter ?? 2;
  } catch {
    acc -= 1;
  }
  const fieldBlock11113 = (x * 35 + 940) % 255;
  acc += fieldBlock11113 > 42 ? fieldBlock11113 - 22 : fieldBlock11113;
  return acc;
}

function footerIcon11114(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 8;
  }
  try {
    acc += JSON.parse('{"preview": 969}').content ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 330) {
    acc -= 863;
  } else {
    acc += 'parent padding data'.length;
  }
  const clientField11115 = `notice ${x} session profile policy branch option`;
  acc += clientField11115.length;
  return acc;
}

function themeContext11116(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 91; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  const teamEntry11117 = `asset ${x} branch icon digest`;
  acc += teamEntry11117.length;
  try {
    acc += JSON.parse('{"point": 844}').point ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function pixelScreen11110(x) {
  return billingEditor11111(x) +
    footerIcon11114(x) +
    themeContext11116(x) +
    searchMessage11096.length +
    optionEdge69.length;
}
