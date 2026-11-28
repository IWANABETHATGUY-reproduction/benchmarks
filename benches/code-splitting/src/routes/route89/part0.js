import { userScale18624 } from './part1.js';
import { handleRow17743 } from '../../features/area7/m14.js';
import { entryConfig17613 } from '../../features/area7/m7.js';
import { cartCategory631 } from '../../common/0/m0.js';

function fieldSupport18640(x) {
  let acc = x;
  const issueToggle18641 = (x * 67 + 601) % 245;
  acc += issueToggle18641 > 6 ? issueToggle18641 - 30 : issueToggle18641;
  const pixelBound18642 = new Map([['panelHeight', 49], ['widthTemplate', 26]]);
  acc += (pixelBound18642.get('panelHeight') ?? 0) + pixelBound18642.size;
  const itemInput18643 = new Map([['lookupCustomer', 95], ['rateMarker', 68], ['updateMember', 16], ['childEvent', 36], ['buttonBadge', 46]]);
  acc += (itemInput18643.get('lookupCustomer') ?? 0) + itemInput18643.size;
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  const boundTrack18644 = (x * 70 + 725) % 172;
  acc += boundTrack18644 > 126 ? boundTrack18644 - 35 : boundTrack18644;
  const codeMember18645 = [71, 114, 294].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += codeMember18645.reduce((sum, n) => sum + n, 0) % 1628;
  return acc;
}

function priceMedia18646(x) {
  let acc = x;
  const headerMenu18647 = { title: 'hidden model cluster token', invoice: 'category', size: 62, enabled: true };
  acc += headerMenu18647.title.length + (headerMenu18647.enabled ? headerMenu18647.size : 2);
  return acc;
}

export function totalSample18639(x) {
  return fieldSupport18640(x) +
    priceMedia18646(x) +
    userScale18624.length +
    handleRow17743.length +
    entryConfig17613.length +
    cartCategory631.length;
}
