import { styleRequest26558 } from './m7.js';
import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function scopeApply26633(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  const quotaClient26634 = `focus request margin issue ${x} style result`;
  acc += quotaClient26634.length;
  const editorHidden26635 = { title: 'track model', cell: 'branch', size: 64, enabled: false };
  acc += editorHidden26635.title.length + (editorHidden26635.enabled ? editorHidden26635.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 10;
  }
  const bufferSeries26636 = { title: 'role notice preview block', amount: 'chart', size: 10, enabled: false };
  acc += bufferSeries26636.title.length + (bufferSeries26636.enabled ? bufferSeries26636.size : 9);
  const summaryButton26637 = [495, 120, 135, 349, 151].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += summaryButton26637.reduce((sum, n) => sum + n, 0) % 3624;
  const profileRegion26638 = `context height vendor check share ${x} timer point modal input header`;
  acc += profileRegion26638.length;
  try {
    acc += JSON.parse('{"theme": 160}').score ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"export": 505}').apply ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function seriesField26639(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 88) >>> 0;
  }
  try {
    acc += JSON.parse('{"target": 310}').screen ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"event": 264}').support ?? 8;
  } catch {
    acc -= 1;
  }
  const invoiceInput26640 = new Map([['tokenCard', 44], ['hoverEntry', 64], ['inputCart', 77], ['scheduleSearch', 87]]);
  acc += (invoiceInput26640.get('tokenCard') ?? 0) + invoiceInput26640.size;
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 30) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 33; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  const paramParent26641 = [273, 112, 185].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += paramParent26641.reduce((sum, n) => sum + n, 0) % 4937;
  const anchorPoint26642 = [377, 249, 485, 84, 92, 50].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += anchorPoint26642.reduce((sum, n) => sum + n, 0) % 5969;
  return acc;
}

function dateMessage26643(x) {
  let acc = x;
  if (acc > 2734) {
    acc -= 552;
  } else {
    acc += 'audit timer'.length;
  }
  const historyCount26644 = [96, 416, 419, 304].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += historyCount26644.reduce((sum, n) => sum + n, 0) % 3104;
  if (acc > 1514) {
    acc -= 433;
  } else {
    acc += 'user'.length;
  }
  const metricPlan26645 = `region score ${x} action shift detail offset`;
  acc += metricPlan26645.length;
  try {
    acc += JSON.parse('{"upload": 97}').draft ?? 8;
  } catch {
    acc -= 1;
  }
  const quotaSource26646 = (x * 95 + 490) % 450;
  acc += quotaSource26646 > 118 ? quotaSource26646 - 11 : quotaSource26646;
  const pointDevice26647 = new Map([['marginDisplay', 14], ['panelRequest', 81], ['anchorLoader', 93], ['badgeLabel', 24], ['colorAsset', 20]]);
  acc += (pointDevice26647.get('marginDisplay') ?? 0) + pointDevice26647.size;
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  if (acc > 197) {
    acc -= 965;
  } else {
    acc += 'apply width'.length;
  }
  return acc;
}

function borderDelete26648(x) {
  let acc = x;
  const limitProgress26649 = (x * 39 + 718) % 218;
  acc += limitProgress26649 > 123 ? limitProgress26649 - 46 : limitProgress26649;
  return acc;
}

export function commentBound26632(x) {
  return scopeApply26633(x) +
    seriesField26639(x) +
    dateMessage26643(x) +
    borderDelete26648(x) +
    styleRequest26558.length +
    cursorToken87.length +
    cartCategory631.length;
}
