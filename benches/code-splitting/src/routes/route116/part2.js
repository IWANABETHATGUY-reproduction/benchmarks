import { tableBranch22515 } from './part3.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { periodCheck21621 } from '../../features/area9/m27.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { itemSlot826 } from '../../common/0/m16.js';

function resultSearch22522(x) {
  let acc = x;
  const buttonPoint22523 = [419, 64, 468, 161, 81].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += buttonPoint22523.reduce((sum, n) => sum + n, 0) % 5531;
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 18;
  }
  const formatDocument22524 = { title: 'primary issue loader contact buffer modal', chart: 'upload', size: 32, enabled: false };
  acc += formatDocument22524.title.length + (formatDocument22524.enabled ? formatDocument22524.size : 1);
  return acc;
}

class PointContent22525 {
  constructor(x) {
    this.x = x;
  }
  columnChild() {
    const x = this.x;
    let acc = x;
    const positionHandle22526 = (x * 43 + 323) % 315;
  acc += positionHandle22526 > 132 ? positionHandle22526 - 1 : positionHandle22526;
    try {
    acc += JSON.parse('{"folder": 589}').token ?? 5;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 20) >>> 0;
  }
    acc += this.tableContext();
    acc += this.pendingCheck();
    return acc;
  }
  tableContext() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 45; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 21) >>> 0;
  }
    const dataSearch22527 = (x * 49 + 97) % 269;
  acc += dataSearch22527 > 6 ? dataSearch22527 - 11 : dataSearch22527;
    for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 22;
  }
    return acc;
  }
  pendingCheck() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"channel": 79}').category ?? 2;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 20;
  }
    const vendorCalendar22528 = [388, 117, 11, 270, 295].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += vendorCalendar22528.reduce((sum, n) => sum + n, 0) % 6771;
    return acc;
  }
}

function fileMessage22529(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 9; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  if (acc > 2703) {
    acc -= 632;
  } else {
    acc += 'badge'.length;
  }
  const clientPrice22530 = (x * 48 + 317) % 230;
  acc += clientPrice22530 > 93 ? clientPrice22530 - 21 : clientPrice22530;
  const positionRange22531 = `parent pending ${x} sort icon delete`;
  acc += positionRange22531.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 15;
  }
  return acc;
}

class UploadThread22532 {
  constructor(x) {
    this.x = x;
  }
  numberDevice() {
    const x = this.x;
    let acc = x;
    const toggleSort22533 = [309, 66, 229, 370, 75, 113, 16].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += toggleSort22533.reduce((sum, n) => sum + n, 0) % 3660;
    acc += this.cursorTheme();
    return acc;
  }
  cursorTheme() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 109) >>> 0;
  }
    return acc;
  }
}

export function optionDigest22521(x) {
  return resultSearch22522(x) +
    new PointContent22525(x).columnChild() +
    fileMessage22529(x) +
    new UploadThread22532(x).numberDevice() +
    tableBranch22515.length +
    statusLabel21277.length +
    periodCheck21621.length +
    pickerColor21299.length +
    itemSlot826.length;
}
