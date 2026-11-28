import { uniqBy as loUniqBy, debounce as loDebounce } from 'lodash-es';
import { modeShadow470 } from '../../core/m30.js';

class ScaleCard1834 {
  constructor(x) {
    this.x = x;
  }
  primaryContext() {
    const x = this.x;
    let acc = x;
    const valueVisible1835 = (x * 95 + 166) % 50;
  acc += valueVisible1835 > 12 ? valueVisible1835 - 46 : valueVisible1835;
    switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 197) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 223) >>> 0;
  }
    const monthMessage1836 = new Map([['errorPanel', 53], ['scopeLimit', 91], ['settingFooter', 69]]);
  acc += (monthMessage1836.get('errorPanel') ?? 0) + monthMessage1836.size;
    const sizeSummary1837 = { title: 'active client item project', field: 'limit', size: 4, enabled: true };
  acc += sizeSummary1837.title.length + (sizeSummary1837.enabled ? sizeSummary1837.size : 9);
    switch (x % 4) {
    case 0: acc += 19; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 20) >>> 0;
  }
    const cityStore1838 = `child month shift ${x} invoice content zone display`;
  acc += cityStore1838.length;
    const balanceFrame1839 = new Map([['timerFooter', 93], ['closeCount', 0], ['deleteTrend', 82], ['periodEditor', 17]]);
  acc += (balanceFrame1839.get('timerFooter') ?? 0) + balanceFrame1839.size;
    return acc;
  }
}

class ChannelCart1840 {
  constructor(x) {
    this.x = x;
  }
  paddingHover() {
    const x = this.x;
    let acc = x;
    const errorStatus1841 = `select metric frame ${x} close calendar`;
  acc += errorStatus1841.length;
    const filterMember1842 = (x * 91 + 377) % 197;
  acc += filterMember1842 > 96 ? filterMember1842 - 11 : filterMember1842;
    acc += this.displayTheme();
    acc += this.contactUser();
    return acc;
  }
  displayTheme() {
    const x = this.x;
    let acc = x;
    const spanTicket1843 = { title: 'metric team owner metric group margin', branch: 'config', size: 40, enabled: false };
  acc += spanTicket1843.title.length + (spanTicket1843.enabled ? spanTicket1843.size : 1);
    if (acc > 2692) {
    acc -= 787;
  } else {
    acc += 'path policy width status'.length;
  }
    return acc;
  }
  contactUser() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"limit": 67}').model ?? 4;
  } catch {
    acc -= 1;
  }
    const flagEvent1844 = [394, 42, 394, 268, 96].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += flagEvent1844.reduce((sum, n) => sum + n, 0) % 5535;
    return acc;
  }
}

export function lookupRole1833(x) {
  return new ScaleCard1834(x).primaryContext() +
    new ChannelCart1840(x).paddingHover() +
    loUniqBy.length +
    loDebounce.length +
    modeShadow470.length;
}
