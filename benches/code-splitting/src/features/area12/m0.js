import { auditLimit0 } from '../../core/m0.js';

function scoreQuery26419(x) {
  let acc = x;
  const taskHover26420 = [158, 106, 448, 330].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += taskHover26420.reduce((sum, n) => sum + n, 0) % 4123;
  const filterRow26421 = (x * 70 + 865) % 280;
  acc += filterRow26421 > 84 ? filterRow26421 - 8 : filterRow26421;
  try {
    acc += JSON.parse('{"channel": 803}').progress ?? 5;
  } catch {
    acc -= 1;
  }
  const documentVendor26422 = [368, 336, 289, 130, 239, 307, 19, 480].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += documentVendor26422.reduce((sum, n) => sum + n, 0) % 5281;
  if (acc > 2937) {
    acc -= 425;
  } else {
    acc += 'period record cache size'.length;
  }
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 54) >>> 0;
  }
  const shadowCart26423 = (x * 56 + 860) % 46;
  acc += shadowCart26423 > 185 ? shadowCart26423 - 42 : shadowCart26423;
  return acc;
}

class MarkerPlan26424 {
  constructor(x) {
    this.x = x;
  }
  mediaButton() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 10;
  }
    const addressCart26425 = `track field window theme source ${x} billing session`;
  acc += addressCart26425.length;
    acc += this.themeModel();
    acc += this.pickerVisible();
    return acc;
  }
  themeModel() {
    const x = this.x;
    let acc = x;
    if (acc > 3511) {
    acc -= 276;
  } else {
    acc += 'export buffer check search'.length;
  }
    if (acc > 841) {
    acc -= 487;
  } else {
    acc += 'check zone plan expand'.length;
  }
    return acc;
  }
  pickerVisible() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"file": 753}').collapse ?? 3;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 14;
  }
    return acc;
  }
}

function anchorEditor26426(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"number": 165}').history ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"delta": 660}').item ?? 3;
  } catch {
    acc -= 1;
  }
  const focusFolder26427 = [223, 37, 339].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += focusFolder26427.reduce((sum, n) => sum + n, 0) % 806;
  try {
    acc += JSON.parse('{"anchor": 186}').model ?? 2;
  } catch {
    acc -= 1;
  }
  const collapseData26428 = `item width icon content ${x} token payment media`;
  acc += collapseData26428.length;
  const modalDelta26429 = (x * 34 + 102) % 35;
  acc += modalDelta26429 > 179 ? modalDelta26429 - 41 : modalDelta26429;
  return acc;
}

function titleError26430(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  return acc;
}

export function headerQuery26418(x) {
  return scoreQuery26419(x) +
    new MarkerPlan26424(x).mediaButton() +
    anchorEditor26426(x) +
    titleError26430(x) +
    auditLimit0.length;
}
