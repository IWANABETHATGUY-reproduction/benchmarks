import { optionEdge69 } from '../../core/m4.js';

class ContactEdge15804 {
  constructor(x) {
    this.x = x;
  }
  entrySeries() {
    const x = this.x;
    let acc = x;
    if (acc > 4494) {
    acc -= 753;
  } else {
    acc += 'client frame cart option'.length;
  }
    const periodMonth15805 = [323, 370, 492, 380, 478, 458, 0, 98].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += periodMonth15805.reduce((sum, n) => sum + n, 0) % 2574;
    const labelWorkspace15806 = { title: 'view detail handle', region: 'path', size: 27, enabled: true };
  acc += labelWorkspace15806.title.length + (labelWorkspace15806.enabled ? labelWorkspace15806.size : 3);
    for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 28;
  }
    return acc;
  }
}

export function configItem15803(x) {
  return new ContactEdge15804(x).entrySeries() +
    optionEdge69.length;
}
