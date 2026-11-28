import { orderPending29858 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function slotInput29877(x) {
  let acc = x;
  const filterDelete29878 = [169, 162, 388].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += filterDelete29878.reduce((sum, n) => sum + n, 0) % 9871;
  const labelMenu29879 = new Map([['pixelMerge', 36], ['menuFeature', 38]]);
  acc += (labelMenu29879.get('pixelMerge') ?? 0) + labelMenu29879.size;
  try {
    acc += JSON.parse('{"flag": 90}').modal ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function markerSeries29880(x) {
  let acc = x;
  const dashboardFormat29881 = `column billing edge ${x} comment anchor event result label`;
  acc += dashboardFormat29881.length;
  try {
    acc += JSON.parse('{"review": 345}').anchor ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function ticketBalance29876(x) {
  return slotInput29877(x) +
    markerSeries29880(x) +
    orderPending29858.length +
    sizeCell8.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return ticketBalance29876(x) + widget.default(x);
}
