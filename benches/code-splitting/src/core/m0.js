function clusterDevice1(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 9; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 122) >>> 0;
  }
  try {
    acc += JSON.parse('{"target": 324}').record ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 20;
  }
  const targetEmail2 = (x * 91 + 769) % 216;
  acc += targetEmail2 > 145 ? targetEmail2 - 8 : targetEmail2;
  if (acc > 3641) {
    acc -= 51;
  } else {
    acc += 'lookup'.length;
  }
  try {
    acc += JSON.parse('{"period": 682}').setting ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

class FormatModel3 {
  constructor(x) {
    this.x = x;
  }
  iconList() {
    const x = this.x;
    let acc = x;
    const formatRecord4 = `list visible task review ${x} upload search batch block`;
  acc += formatRecord4.length;
    switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 74) >>> 0;
  }
    acc += this.memberPage();
    acc += this.seriesSummary();
    return acc;
  }
  memberPage() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 193) >>> 0;
  }
    const uploadPrice5 = { title: 'section billing hover client record', select: 'point', size: 64, enabled: false };
  acc += uploadPrice5.title.length + (uploadPrice5.enabled ? uploadPrice5.size : 9);
    return acc;
  }
  seriesSummary() {
    const x = this.x;
    let acc = x;
    const teamUpload6 = `entry policy trend header pending ${x} popup`;
  acc += teamUpload6.length;
    switch (x % 3) {
    case 0: acc += 88; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 217) >>> 0;
  }
    return acc;
  }
}

function teamApply7(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 31;
  }
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  return acc;
}

export function auditLimit0(x) {
  return clusterDevice1(x) +
    new FormatModel3(x).iconList() +
    teamApply7(x);
}
