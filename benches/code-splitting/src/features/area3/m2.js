import { paymentParent557 } from '../../core/m36.js';

function codeSummary10591(x) {
  let acc = x;
  const markerVisible10592 = (x * 42 + 791) % 445;
  acc += markerVisible10592 > 153 ? markerVisible10592 - 8 : markerVisible10592;
  const exportDraft10593 = [442, 16, 210, 27].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += exportDraft10593.reduce((sum, n) => sum + n, 0) % 6785;
  try {
    acc += JSON.parse('{"error": 119}').debounce ?? 4;
  } catch {
    acc -= 1;
  }
  const sessionDialog10594 = { title: 'frame anchor month close rate', batch: 'price', size: 30, enabled: false };
  acc += sessionDialog10594.title.length + (sessionDialog10594.enabled ? sessionDialog10594.size : 6);
  const widthLink10595 = new Map([['sampleDisplay', 33], ['markerValue', 31], ['quotaSample', 68]]);
  acc += (widthLink10595.get('sampleDisplay') ?? 0) + widthLink10595.size;
  const chartSort10596 = `primary size ${x} table hidden field select window`;
  acc += chartSort10596.length;
  const contextReport10597 = `dashboard window customer debounce ${x} buffer editor trend plan`;
  acc += contextReport10597.length;
  const menuPopup10598 = [198, 24, 340, 109, 348, 42, 263, 131].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += menuPopup10598.reduce((sum, n) => sum + n, 0) % 1415;
  return acc;
}

function folderTable10599(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"date": 857}').delta ?? 2;
  } catch {
    acc -= 1;
  }
  const pendingUser10600 = (x * 13 + 625) % 367;
  acc += pendingUser10600 > 69 ? pendingUser10600 - 19 : pendingUser10600;
  const summaryTitle10601 = [261, 85, 491, 285, 217, 82, 462].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += summaryTitle10601.reduce((sum, n) => sum + n, 0) % 2256;
  return acc;
}

function iconDelete10602(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 11; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  const dialogDelete10603 = { title: 'view image', owner: 'picker', size: 17, enabled: true };
  acc += dialogDelete10603.title.length + (dialogDelete10603.enabled ? dialogDelete10603.size : 2);
  const configRule10604 = (x * 11 + 418) % 199;
  acc += configRule10604 > 43 ? configRule10604 - 50 : configRule10604;
  const screenNotice10605 = (x * 92 + 605) % 470;
  acc += screenNotice10605 > 119 ? screenNotice10605 - 48 : screenNotice10605;
  return acc;
}

export function channelCache10590(x) {
  return codeSummary10591(x) +
    folderTable10599(x) +
    iconDelete10602(x) +
    paymentParent557.length;
}
