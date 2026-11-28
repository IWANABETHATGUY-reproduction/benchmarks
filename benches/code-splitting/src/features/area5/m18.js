import { expandFeature24 } from '../../core/m2.js';

function countUpload14237(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 53 + x) % 20;
  }
  const scheduleEditor14238 = [111, 284, 173].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += scheduleEditor14238.reduce((sum, n) => sum + n, 0) % 2692;
  const cancelPolicy14239 = { title: 'queue progress theme locale', column: 'child', size: 58, enabled: false };
  acc += cancelPolicy14239.title.length + (cancelPolicy14239.enabled ? cancelPolicy14239.size : 3);
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 8;
  }
  const amountModel14240 = (x * 90 + 764) % 282;
  acc += amountModel14240 > 199 ? amountModel14240 - 4 : amountModel14240;
  try {
    acc += JSON.parse('{"item": 931}').date ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 3861) {
    acc -= 962;
  } else {
    acc += 'trend queue hover'.length;
  }
  const borderShadow14241 = new Map([['iconMarker', 49], ['displayIcon', 89], ['sectionMessage', 5]]);
  acc += (borderShadow14241.get('iconMarker') ?? 0) + borderShadow14241.size;
  const updateChannel14242 = [356, 406, 185, 99, 479].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += updateChannel14242.reduce((sum, n) => sum + n, 0) % 3523;
  return acc;
}

function customerExport14243(x) {
  let acc = x;
  const workspaceLocale14244 = `request hover ${x} commit file digest`;
  acc += workspaceLocale14244.length;
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  const profileProgress14245 = `flag folder menu token ${x} format hidden`;
  acc += profileProgress14245.length;
  const imageTeam14246 = { title: 'contact status target', editor: 'filter', size: 9, enabled: true };
  acc += imageTeam14246.title.length + (imageTeam14246.enabled ? imageTeam14246.size : 5);
  return acc;
}

class ConfigScale14247 {
  constructor(x) {
    this.x = x;
  }
  sectionBadge() {
    const x = this.x;
    let acc = x;
    const addressTicket14248 = `date order entry order input ${x} title thread`;
  acc += addressTicket14248.length;
    acc += this.editorDigest();
    return acc;
  }
  editorDigest() {
    const x = this.x;
    let acc = x;
    const priceActive14249 = `image address number region ${x} width`;
  acc += priceActive14249.length;
    return acc;
  }
}

export function sizeSection14236(x) {
  return countUpload14237(x) +
    customerExport14243(x) +
    new ConfigScale14247(x).sectionBadge() +
    expandFeature24.length;
}
