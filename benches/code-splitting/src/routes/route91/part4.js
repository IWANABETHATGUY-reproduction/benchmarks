import { tableDevice18690 } from './part5.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { listEvent17815 } from '../../features/area7/m19.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { reviewQueue1810 } from '../../common/1/m85.js';

class ColumnCluster18698 {
  constructor(x) {
    this.x = x;
  }
  sheetHeight() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 183) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 8) >>> 0;
  }
    const errorTotal18699 = { title: 'bound tooltip option series data apply', document: 'task', size: 9, enabled: false };
  acc += errorTotal18699.title.length + (errorTotal18699.enabled ? errorTotal18699.size : 9);
    switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 86) >>> 0;
  }
    return acc;
  }
}

function deleteData18700(x) {
  let acc = x;
  const flagOrder18701 = [225, 475, 393, 158, 268, 167, 149].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += flagOrder18701.reduce((sum, n) => sum + n, 0) % 5010;
  const resultDelete18702 = new Map([['calendarContent', 1], ['deltaRecord', 90]]);
  acc += (resultDelete18702.get('calendarContent') ?? 0) + resultDelete18702.size;
  const quotaConfirm18703 = [374, 59, 175, 155].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += quotaConfirm18703.reduce((sum, n) => sum + n, 0) % 3359;
  const seriesTimer18704 = `code billing toggle ${x} cursor`;
  acc += seriesTimer18704.length;
  const documentButton18705 = { title: 'schedule range session content', editor: 'locale', size: 63, enabled: true };
  acc += documentButton18705.title.length + (documentButton18705.enabled ? documentButton18705.size : 3);
  const taskFormat18706 = [416, 20, 290, 329, 451].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += taskFormat18706.reduce((sum, n) => sum + n, 0) % 808;
  const markerPosition18707 = [87, 422, 299, 310, 263].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += markerPosition18707.reduce((sum, n) => sum + n, 0) % 5495;
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  const paramFolder18708 = new Map([['shareFlag', 22], ['heightTitle', 26]]);
  acc += (paramFolder18708.get('shareFlag') ?? 0) + paramFolder18708.size;
  return acc;
}

export function addressPlan18697(x) {
  return new ColumnCluster18698(x).sheetHeight() +
    deleteData18700(x) +
    tableDevice18690.length +
    templateRow17466.length +
    listEvent17815.length +
    themeAmount17527.length +
    reviewQueue1810.length;
}
