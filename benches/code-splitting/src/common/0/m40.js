import { auditLimit0 } from '../../core/m0.js';
import { updateHover266 } from '../../core/m16.js';

function cityCommit1166(x) {
  let acc = x;
  const modeMonth1167 = [493, 278, 415, 177].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += modeMonth1167.reduce((sum, n) => sum + n, 0) % 2050;
  try {
    acc += JSON.parse('{"request": 307}').merge ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 4728) {
    acc -= 353;
  } else {
    acc += 'cancel'.length;
  }
  try {
    acc += JSON.parse('{"comment": 136}').policy ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 3120) {
    acc -= 630;
  } else {
    acc += 'path'.length;
  }
  if (acc > 209) {
    acc -= 50;
  } else {
    acc += 'button'.length;
  }
  const menuDevice1168 = [255, 170, 106, 118, 41].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += menuDevice1168.reduce((sum, n) => sum + n, 0) % 5072;
  return acc;
}

function shadowSupport1169(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"role": 538}').stream ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 30;
  }
  if (acc > 3872) {
    acc -= 274;
  } else {
    acc += 'update sheet flag'.length;
  }
  return acc;
}

function queryBatch1170(x) {
  let acc = x;
  const ownerWindow1171 = [367, 326, 305, 306, 36].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += ownerWindow1171.reduce((sum, n) => sum + n, 0) % 501;
  const scaleProject1172 = (x * 27 + 317) % 306;
  acc += scaleProject1172 > 94 ? scaleProject1172 - 28 : scaleProject1172;
  const noticeMonth1173 = `summary ${x} cluster`;
  acc += noticeMonth1173.length;
  return acc;
}

export function flagHeader1165(x) {
  return cityCommit1166(x) +
    shadowSupport1169(x) +
    queryBatch1170(x) +
    auditLimit0.length +
    updateHover266.length;
}
