import { contextDrawer10730 } from '../../features/area3/m7.js';
import { reviewButton10619 } from '../../features/area3/m4.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function themeInput11354(x) {
  let acc = x;
  if (acc > 2836) {
    acc -= 613;
  } else {
    acc += 'loader cursor'.length;
  }
  if (acc > 2231) {
    acc -= 288;
  } else {
    acc += 'locale row document'.length;
  }
  switch (x % 4) {
    case 0: acc += 27; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  if (acc > 4336) {
    acc -= 70;
  } else {
    acc += 'draft position'.length;
  }
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  return acc;
}

function contentPixel11355(x) {
  let acc = x;
  if (acc > 673) {
    acc -= 504;
  } else {
    acc += 'range apply'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 11;
  }
  try {
    acc += JSON.parse('{"policy": 235}').row ?? 5;
  } catch {
    acc -= 1;
  }
  const handleAudit11356 = `report preview image ${x} lookup handle path`;
  acc += handleAudit11356.length;
  if (acc > 4840) {
    acc -= 215;
  } else {
    acc += 'update'.length;
  }
  if (acc > 4309) {
    acc -= 570;
  } else {
    acc += 'color value'.length;
  }
  return acc;
}

function balanceEntry11357(x) {
  let acc = x;
  if (acc > 2066) {
    acc -= 528;
  } else {
    acc += 'table'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 10;
  }
  if (acc > 2018) {
    acc -= 366;
  } else {
    acc += 'confirm layout'.length;
  }
  return acc;
}

export function planOption11353(x) {
  return themeInput11354(x) +
    contentPixel11355(x) +
    balanceEntry11357(x) +
    contextDrawer10730.length +
    reviewButton10619.length +
    confirmBatch10578.length +
    cartCategory631.length;
}
