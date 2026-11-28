import { templateRow17466 } from '../../features/area7/m0.js';
import { deltaPage18072 } from '../../features/area7/m32.js';
import { detailRule17660 } from '../../features/area7/m10.js';
import { timerTab17506 } from '../../features/area7/m1.js';

class CityConfig18691 {
  constructor(x) {
    this.x = x;
  }
  settingPrimary() {
    const x = this.x;
    let acc = x;
    const pointBadge18692 = `card ${x} cursor context category rate file`;
  acc += pointBadge18692.length;
    const regionImage18693 = { title: 'ticket view batch', number: 'point', size: 17, enabled: true };
  acc += regionImage18693.title.length + (regionImage18693.enabled ? regionImage18693.size : 9);
    acc += this.deltaCalendar();
    return acc;
  }
  deltaCalendar() {
    const x = this.x;
    let acc = x;
    if (acc > 4538) {
    acc -= 388;
  } else {
    acc += 'message count series button'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 22;
  }
    return acc;
  }
}

function domainBadge18694(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 25;
  }
  const memberDisplay18695 = (x * 5 + 144) % 26;
  acc += memberDisplay18695 > 94 ? memberDisplay18695 - 6 : memberDisplay18695;
  const sourceInput18696 = (x * 35 + 492) % 166;
  acc += sourceInput18696 > 190 ? sourceInput18696 - 17 : sourceInput18696;
  return acc;
}

export function tableDevice18690(x) {
  return new CityConfig18691(x).settingPrimary() +
    domainBadge18694(x) +
    templateRow17466.length +
    deltaPage18072.length +
    detailRule17660.length +
    timerTab17506.length;
}
