import { eventPanel15150 } from './part0.js';
import { optionEdge69 } from '../../core/m4.js';

function stepRegion15179(x) {
  let acc = x;
  const balanceHeader15180 = new Map([['categoryParam', 24], ['focusRange', 91]]);
  acc += (balanceHeader15180.get('categoryParam') ?? 0) + balanceHeader15180.size;
  if (acc > 2846) {
    acc -= 306;
  } else {
    acc += 'metric'.length;
  }
  if (acc > 2590) {
    acc -= 867;
  } else {
    acc += 'cursor option banner'.length;
  }
  switch (x % 5) {
    case 0: acc += 78; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  const scheduleInvoice15181 = { title: 'frame child', step: 'draft', size: 5, enabled: false };
  acc += scheduleInvoice15181.title.length + (scheduleInvoice15181.enabled ? scheduleInvoice15181.size : 2);
  const shadowDraft15182 = { title: 'hover panel timer billing shift', footer: 'contact', size: 16, enabled: true };
  acc += shadowDraft15182.title.length + (shadowDraft15182.enabled ? shadowDraft15182.size : 4);
  try {
    acc += JSON.parse('{"context": 931}').footer ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"date": 221}').contact ?? 2;
  } catch {
    acc -= 1;
  }
  const themeSlot15183 = (x * 57 + 890) % 64;
  acc += themeSlot15183 > 108 ? themeSlot15183 - 11 : themeSlot15183;
  return acc;
}

function vendorCommit15184(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"marker": 734}').picker ?? 6;
  } catch {
    acc -= 1;
  }
  const errorAccount15185 = `cart edge window cancel ${x} point`;
  acc += errorAccount15185.length;
  const handleRole15186 = new Map([['captionStore', 72], ['noticeMedia', 26], ['metricSetting', 32], ['titleEdge', 68], ['vendorBorder', 61]]);
  acc += (handleRole15186.get('captionStore') ?? 0) + handleRole15186.size;
  const sampleFile15187 = { title: 'visible delta report email mode', section: 'block', size: 4, enabled: false };
  acc += sampleFile15187.title.length + (sampleFile15187.enabled ? sampleFile15187.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 15;
  }
  return acc;
}

class PositionStream15188 {
  constructor(x) {
    this.x = x;
  }
  bufferSample() {
    const x = this.x;
    let acc = x;
    const previewWindow15189 = (x * 6 + 973) % 121;
  acc += previewWindow15189 > 99 ? previewWindow15189 - 21 : previewWindow15189;
    acc += this.invoiceRegion();
    acc += this.rowPanel();
    return acc;
  }
  invoiceRegion() {
    const x = this.x;
    let acc = x;
    const imageCursor15190 = `price city channel tab ${x} layout file template detail calendar`;
  acc += imageCursor15190.length;
    return acc;
  }
  rowPanel() {
    const x = this.x;
    let acc = x;
    const commentRow15191 = { title: 'plan message template mode confirm', block: 'customer', size: 14, enabled: true };
  acc += commentRow15191.title.length + (commentRow15191.enabled ? commentRow15191.size : 8);
    return acc;
  }
}

export function recordPicker15178(x) {
  return stepRegion15179(x) +
    vendorCommit15184(x) +
    new PositionStream15188(x).bufferSample() +
    eventPanel15150.length +
    optionEdge69.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return recordPicker15178(x);
}
