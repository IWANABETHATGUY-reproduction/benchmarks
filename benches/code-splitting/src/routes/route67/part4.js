import { windowPath15245 } from './part5.js';
import { colorEntry14218 } from '../../features/area5/m16.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';

function listEditor15263(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"mode": 959}').review ?? 9;
  } catch {
    acc -= 1;
  }
  const iconRange15264 = `cell page ${x} client window child badge scope`;
  acc += iconRange15264.length;
  try {
    acc += JSON.parse('{"month": 527}').series ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cellCheck15265(x) {
  let acc = x;
  const shadowAsset15266 = (x * 8 + 247) % 177;
  acc += shadowAsset15266 > 172 ? shadowAsset15266 - 28 : shadowAsset15266;
  const trackAudit15267 = (x * 72 + 756) % 401;
  acc += trackAudit15267 > 88 ? trackAudit15267 - 3 : trackAudit15267;
  if (acc > 4464) {
    acc -= 122;
  } else {
    acc += 'sample banner version user'.length;
  }
  return acc;
}

export function slotTimer15262(x) {
  return listEditor15263(x) +
    cellCheck15265(x) +
    windowPath15245.length +
    colorEntry14218.length +
    sizeTeam14006.length;
}
