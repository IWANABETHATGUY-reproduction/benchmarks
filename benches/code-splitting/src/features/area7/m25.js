import { confirmSlot53 } from '../../core/m3.js';

function editorPrice17958(x) {
  let acc = x;
  const blockPrimary17959 = `data cart check ${x} item channel dialog`;
  acc += blockPrimary17959.length;
  const monthSchedule17960 = (x * 21 + 360) % 14;
  acc += monthSchedule17960 > 141 ? monthSchedule17960 - 33 : monthSchedule17960;
  if (acc > 1870) {
    acc -= 517;
  } else {
    acc += 'stream upload calendar'.length;
  }
  return acc;
}

function workspaceEmail17961(x) {
  let acc = x;
  if (acc > 2486) {
    acc -= 529;
  } else {
    acc += 'theme flag'.length;
  }
  try {
    acc += JSON.parse('{"window": 225}').code ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 1; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  try {
    acc += JSON.parse('{"share": 548}').button ?? 2;
  } catch {
    acc -= 1;
  }
  const uploadParam17962 = { title: 'range list column popup', series: 'stream', size: 54, enabled: false };
  acc += uploadParam17962.title.length + (uploadParam17962.enabled ? uploadParam17962.size : 5);
  const streamPath17963 = [330, 12, 72].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += streamPath17963.reduce((sum, n) => sum + n, 0) % 1490;
  if (acc > 3548) {
    acc -= 812;
  } else {
    acc += 'address size'.length;
  }
  return acc;
}

function iconTrend17964(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 28;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 28;
  }
  const applyBorder17965 = `offset ${x} amount position`;
  acc += applyBorder17965.length;
  switch (x % 5) {
    case 0: acc += 84; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 232) >>> 0;
  }
  const commitDomain17966 = [0, 240, 12, 459, 27].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += commitDomain17966.reduce((sum, n) => sum + n, 0) % 2102;
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 17;
  }
  const confirmRow17967 = [483, 369, 354, 359].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += confirmRow17967.reduce((sum, n) => sum + n, 0) % 257;
  return acc;
}

function contentContact17968(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"border": 298}').request ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 31;
  }
  const tooltipChart17969 = [333, 364, 206].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += tooltipChart17969.reduce((sum, n) => sum + n, 0) % 1946;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 22;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 11;
  }
  return acc;
}

export function errorTrend17957(x) {
  return editorPrice17958(x) +
    workspaceEmail17961(x) +
    iconTrend17964(x) +
    contentContact17968(x) +
    confirmSlot53.length;
}
