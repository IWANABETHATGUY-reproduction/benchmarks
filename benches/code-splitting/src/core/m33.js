class RangeBlock521 {
  constructor(x) {
    this.x = x;
  }
  blockZone() {
    const x = this.x;
    let acc = x;
    if (acc > 3908) {
    acc -= 170;
  } else {
    acc += 'delete filter schedule sort'.length;
  }
    const windowColumn522 = (x * 87 + 877) % 208;
  acc += windowColumn522 > 46 ? windowColumn522 - 34 : windowColumn522;
    switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 111) >>> 0;
  }
    acc += this.titleSearch();
    acc += this.focusApply();
    return acc;
  }
  titleSearch() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"notice": 639}').toggle ?? 3;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 7;
  }
    const handleParent523 = [369, 443, 160].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += handleParent523.reduce((sum, n) => sum + n, 0) % 1173;
    return acc;
  }
  focusApply() {
    const x = this.x;
    let acc = x;
    if (acc > 1218) {
    acc -= 421;
  } else {
    acc += 'item badge padding filter'.length;
  }
    const pixelSheet524 = (x * 37 + 849) % 326;
  acc += pixelSheet524 > 126 ? pixelSheet524 - 47 : pixelSheet524;
    const documentMember525 = `request ${x} region update action message`;
  acc += documentMember525.length;
    return acc;
  }
}

function queryBalance526(x) {
  let acc = x;
  const searchSession527 = `account queue record ${x} popup profile export document`;
  acc += searchSession527.length;
  if (acc > 2516) {
    acc -= 759;
  } else {
    acc += 'window'.length;
  }
  const deviceTooltip528 = { title: 'sort price commit template banner detail', member: 'check', size: 7, enabled: false };
  acc += deviceTooltip528.title.length + (deviceTooltip528.enabled ? deviceTooltip528.size : 6);
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  try {
    acc += JSON.parse('{"editor": 243}').schedule ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sessionDomain529(x) {
  let acc = x;
  const calendarHandle530 = new Map([['frameSheet', 77], ['tooltipModel', 89], ['trendCell', 84]]);
  acc += (calendarHandle530.get('frameSheet') ?? 0) + calendarHandle530.size;
  return acc;
}

export function issueSheet520(x) {
  return new RangeBlock521(x).blockZone() +
    queryBalance526(x) +
    sessionDomain529(x);
}
