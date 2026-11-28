import { progressOrder18600 } from './part0.js';
import { spanFooter187 } from '../../core/m12.js';

function sizeEmail18618(x) {
  let acc = x;
  const mergeBadge18619 = `collapse folder locale trend close ${x} limit footer cursor height footer`;
  acc += mergeBadge18619.length;
  const dateBadge18620 = [270, 248, 86, 494].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += dateBadge18620.reduce((sum, n) => sum + n, 0) % 1237;
  const orderDelta18621 = new Map([['issuePosition', 55], ['bufferPadding', 37], ['seriesQuota', 19]]);
  acc += (orderDelta18621.get('issuePosition') ?? 0) + orderDelta18621.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 15;
  }
  try {
    acc += JSON.parse('{"batch": 535}').trend ?? 5;
  } catch {
    acc -= 1;
  }
  const commentProject18622 = { title: 'primary active', row: 'sheet', size: 51, enabled: false };
  acc += commentProject18622.title.length + (commentProject18622.enabled ? commentProject18622.size : 5);
  const inputOwner18623 = `owner param active ${x} range banner`;
  acc += inputOwner18623.length;
  return acc;
}

export function calendarPayment18617(x) {
  return sizeEmail18618(x) +
    progressOrder18600.length +
    spanFooter187.length;
}

export default function render(x) {
  return calendarPayment18617(x);
}
