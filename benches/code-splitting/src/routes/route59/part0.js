import { sizeDraft13984 } from './part1.js';
import { draftHover12797 } from '../../features/area4/m28.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';

class HeightMedia13988 {
  constructor(x) {
    this.x = x;
  }
  settingRegion() {
    const x = this.x;
    let acc = x;
    const ruleReview13989 = [403, 35, 14, 235, 111, 253, 491].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += ruleReview13989.reduce((sum, n) => sum + n, 0) % 4709;
    const querySetting13990 = new Map([['colorSize', 30], ['formatStream', 51], ['billingBanner', 62]]);
  acc += (querySetting13990.get('colorSize') ?? 0) + querySetting13990.size;
    const ruleStore13991 = [499, 440, 170].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += ruleStore13991.reduce((sum, n) => sum + n, 0) % 4102;
    const templateRegion13992 = (x * 68 + 963) % 448;
  acc += templateRegion13992 > 65 ? templateRegion13992 - 39 : templateRegion13992;
    const windowToken13993 = new Map([['sessionAddress', 35], ['footerReport', 33]]);
  acc += (windowToken13993.get('sessionAddress') ?? 0) + windowToken13993.size;
    const panelDraft13994 = `flag issue section tag column ${x} pending`;
  acc += panelDraft13994.length;
    return acc;
  }
}

export function bannerCaption13987(x) {
  return new HeightMedia13988(x).settingRegion() +
    sizeDraft13984.length +
    draftHover12797.length +
    trendPosition12447.length +
    ticketPoint12404.length;
}
