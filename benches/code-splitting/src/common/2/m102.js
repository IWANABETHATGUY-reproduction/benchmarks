import { auditLimit0 } from '../../core/m0.js';
import { eventLookup291 } from '../../core/m17.js';
import { screenAnchor645 } from '../0/m2.js';

class DraftLocale2061 {
  constructor(x) {
    this.x = x;
  }
  tableScreen() {
    const x = this.x;
    let acc = x;
    const searchLoader2062 = { title: 'screen column code metric badge button', source: 'email', size: 13, enabled: true };
  acc += searchLoader2062.title.length + (searchLoader2062.enabled ? searchLoader2062.size : 6);
    const actionSelect2063 = `report queue anchor event delete ${x} scale column version`;
  acc += actionSelect2063.length;
    acc += this.sampleBatch();
    acc += this.planLimit();
    return acc;
  }
  sampleBatch() {
    const x = this.x;
    let acc = x;
    const screenTag2064 = new Map([['contextNumber', 95], ['calendarBadge', 45], ['bannerCache', 75]]);
  acc += (screenTag2064.get('contextNumber') ?? 0) + screenTag2064.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 45 + x) % 24;
  }
    return acc;
  }
  planLimit() {
    const x = this.x;
    let acc = x;
    const routeAmount2065 = { title: 'email tooltip', document: 'group', size: 62, enabled: false };
  acc += routeAmount2065.title.length + (routeAmount2065.enabled ? routeAmount2065.size : 6);
    for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 27;
  }
    return acc;
  }
}

function shadowEntry2066(x) {
  let acc = x;
  if (acc > 210) {
    acc -= 377;
  } else {
    acc += 'owner update zone'.length;
  }
  const valueAmount2067 = `sample cluster tooltip ${x} issue branch`;
  acc += valueAmount2067.length;
  const limitPanel2068 = (x * 32 + 316) % 93;
  acc += limitPanel2068 > 117 ? limitPanel2068 - 32 : limitPanel2068;
  switch (x % 4) {
    case 0: acc += 59; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  const pickerPicker2069 = new Map([['metricPrice', 25], ['invoiceDialog', 93], ['featureUpdate', 29], ['pixelError', 63], ['reportToken', 65]]);
  acc += (pickerPicker2069.get('metricPrice') ?? 0) + pickerPicker2069.size;
  return acc;
}

export function imageBorder2060(x) {
  return new DraftLocale2061(x).tableScreen() +
    shadowEntry2066(x) +
    auditLimit0.length +
    eventLookup291.length +
    screenAnchor645.length;
}
