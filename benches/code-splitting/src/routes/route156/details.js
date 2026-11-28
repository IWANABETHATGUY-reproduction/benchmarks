import { modalAddress28431 } from '../../features/area13/m10.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { iconPosition28372 } from '../../features/area13/m8.js';

function dataField28970(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 15;
  }
  if (acc > 130) {
    acc -= 56;
  } else {
    acc += 'address owner list'.length;
  }
  if (acc > 994) {
    acc -= 439;
  } else {
    acc += 'table edge workspace banner'.length;
  }
  try {
    acc += JSON.parse('{"store": 353}').task ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 13;
  }
  return acc;
}

function tooltipCaption28971(x) {
  let acc = x;
  const fieldWorkspace28972 = [342, 377, 254, 279, 349, 268, 260].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += fieldWorkspace28972.reduce((sum, n) => sum + n, 0) % 206;
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 25;
  }
  const seriesOrder28973 = new Map([['eventLink', 19], ['contactFilter', 62], ['listCard', 16], ['ruleCursor', 37], ['targetProfile', 1]]);
  acc += (seriesOrder28973.get('eventLink') ?? 0) + seriesOrder28973.size;
  return acc;
}

export function routeUser28969(x) {
  return dataField28970(x) +
    tooltipCaption28971(x) +
    modalAddress28431.length +
    boundDocument28260.length +
    iconPosition28372.length;
}
