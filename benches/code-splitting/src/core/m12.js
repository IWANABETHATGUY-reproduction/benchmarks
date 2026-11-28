import { groupBy as loGroupBy } from 'lodash-es';

function focusHeight188(x) {
  let acc = x;
  const sortWidth189 = [233, 380, 25, 193, 316].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += sortWidth189.reduce((sum, n) => sum + n, 0) % 6925;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 23;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 19;
  }
  const invoiceProject190 = new Map([['regionMonth', 52], ['detailWindow', 53]]);
  acc += (invoiceProject190.get('regionMonth') ?? 0) + invoiceProject190.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 28;
  }
  const imageSection191 = { title: 'query filter address focus member frame', locale: 'schedule', size: 9, enabled: false };
  acc += imageSection191.title.length + (imageSection191.enabled ? imageSection191.size : 7);
  const orderAudit192 = new Map([['limitFormat', 51], ['buttonBalance', 0], ['requestDrawer', 75], ['debounceSheet', 8], ['seriesRegion', 43]]);
  acc += (orderAudit192.get('limitFormat') ?? 0) + orderAudit192.size;
  const dialogPlan193 = (x * 22 + 682) % 337;
  acc += dialogPlan193 > 177 ? dialogPlan193 - 20 : dialogPlan193;
  if (acc > 2448) {
    acc -= 124;
  } else {
    acc += 'shift content team check'.length;
  }
  return acc;
}

function zoneTheme194(x) {
  let acc = x;
  if (acc > 4709) {
    acc -= 247;
  } else {
    acc += 'file limit preview'.length;
  }
  return acc;
}

export function spanFooter187(x) {
  return focusHeight188(x) +
    zoneTheme194(x) +
    loGroupBy.length;
}
