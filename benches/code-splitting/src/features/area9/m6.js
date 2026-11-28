import { auditLimit0 } from '../../core/m0.js';

function commentTrack21318(x) {
  let acc = x;
  const commentRole21319 = { title: 'hover color primary anchor progress hidden', value: 'region', size: 25, enabled: true };
  acc += commentRole21319.title.length + (commentRole21319.enabled ? commentRole21319.size : 8);
  if (acc > 3355) {
    acc -= 259;
  } else {
    acc += 'mode issue margin'.length;
  }
  try {
    acc += JSON.parse('{"chart": 464}').plan ?? 4;
  } catch {
    acc -= 1;
  }
  const tooltipContext21320 = { title: 'stream review ticket title tooltip', track: 'tooltip', size: 49, enabled: true };
  acc += tooltipContext21320.title.length + (tooltipContext21320.enabled ? tooltipContext21320.size : 3);
  switch (x % 3) {
    case 0: acc += 85; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  const applyCursor21321 = [312, 184, 53, 226, 409, 50].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += applyCursor21321.reduce((sum, n) => sum + n, 0) % 4844;
  const closeEdge21322 = [456, 123, 356, 443, 214, 242, 228, 427].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += closeEdge21322.reduce((sum, n) => sum + n, 0) % 8490;
  return acc;
}

function lookupRate21323(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 29;
  }
  const limitDrawer21324 = [330, 294, 354].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += limitDrawer21324.reduce((sum, n) => sum + n, 0) % 3290;
  const linkCard21325 = (x * 28 + 424) % 476;
  acc += linkCard21325 > 24 ? linkCard21325 - 41 : linkCard21325;
  const routeExpand21326 = `report ${x} team trend buffer dashboard`;
  acc += routeExpand21326.length;
  const eventZone21327 = { title: 'progress media display picker entry queue', search: 'child', size: 23, enabled: true };
  acc += eventZone21327.title.length + (eventZone21327.enabled ? eventZone21327.size : 6);
  const popupButton21328 = (x * 30 + 54) % 94;
  acc += popupButton21328 > 61 ? popupButton21328 - 46 : popupButton21328;
  return acc;
}

class RangeInput21329 {
  constructor(x) {
    this.x = x;
  }
  fileTicket() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 7;
  }
    switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 25) >>> 0;
  }
    acc += this.modelContent();
    acc += this.teamSort();
    return acc;
  }
  modelContent() {
    const x = this.x;
    let acc = x;
    const popupFormat21330 = [43, 267, 167, 267, 483, 54].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += popupFormat21330.reduce((sum, n) => sum + n, 0) % 3180;
    const tooltipVendor21331 = { title: 'progress position period', history: 'display', size: 58, enabled: true };
  acc += tooltipVendor21331.title.length + (tooltipVendor21331.enabled ? tooltipVendor21331.size : 4);
    return acc;
  }
  teamSort() {
    const x = this.x;
    let acc = x;
    const childAddress21332 = (x * 45 + 781) % 115;
  acc += childAddress21332 > 83 ? childAddress21332 - 34 : childAddress21332;
    const loaderChannel21333 = [78, 44, 7, 265, 49, 339].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += loaderChannel21333.reduce((sum, n) => sum + n, 0) % 9313;
    return acc;
  }
}

export function previewFormat21317(x) {
  return commentTrack21318(x) +
    lookupRate21323(x) +
    new RangeInput21329(x).fileTicket() +
    auditLimit0.length;
}
