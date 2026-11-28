import { paramDomain23554 } from './part5.js';
import { commitDelta22870 } from '../../features/area10/m5.js';
import { auditAccount22811 } from '../../features/area10/m0.js';

function groupParam23578(x) {
  let acc = x;
  const formatDevice23579 = (x * 81 + 754) % 16;
  acc += formatDevice23579 > 130 ? formatDevice23579 - 17 : formatDevice23579;
  const ownerBorder23580 = (x * 18 + 797) % 73;
  acc += ownerBorder23580 > 150 ? ownerBorder23580 - 23 : ownerBorder23580;
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 66) >>> 0;
  }
  return acc;
}

function borderMarker23581(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 9;
  }
  const ruleShadow23582 = (x * 13 + 294) % 419;
  acc += ruleShadow23582 > 62 ? ruleShadow23582 - 38 : ruleShadow23582;
  switch (x % 3) {
    case 0: acc += 82; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 81) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  const featureFile23583 = { title: 'zone column expand store', stream: 'cursor', size: 19, enabled: false };
  acc += featureFile23583.title.length + (featureFile23583.enabled ? featureFile23583.size : 5);
  return acc;
}

export function roleDate23577(x) {
  return groupParam23578(x) +
    borderMarker23581(x) +
    paramDomain23554.length +
    commitDelta22870.length +
    auditAccount22811.length;
}
