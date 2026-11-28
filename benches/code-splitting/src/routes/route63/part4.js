import { applyOrder14162 } from '../../features/area5/m11.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { tabCategory672 } from '../../common/0/m6.js';

function settingSearch14854(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 77 + x) % 15;
  }
  const colorDrawer14855 = new Map([['ticketOption', 64], ['userMonth', 48]]);
  acc += (colorDrawer14855.get('ticketOption') ?? 0) + colorDrawer14855.size;
  try {
    acc += JSON.parse('{"cart": 64}').sort ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function modalBranch14856(x) {
  let acc = x;
  const footerParent14857 = { title: 'field view version section link', apply: 'option', size: 4, enabled: true };
  acc += footerParent14857.title.length + (footerParent14857.enabled ? footerParent14857.size : 4);
  const collapseScreen14858 = (x * 86 + 834) % 334;
  acc += collapseScreen14858 > 198 ? collapseScreen14858 - 6 : collapseScreen14858;
  if (acc > 2415) {
    acc -= 501;
  } else {
    acc += 'notice'.length;
  }
  const targetFocus14859 = { title: 'email device query', export: 'source', size: 4, enabled: true };
  acc += targetFocus14859.title.length + (targetFocus14859.enabled ? targetFocus14859.size : 3);
  return acc;
}

function labelBlock14860(x) {
  let acc = x;
  const primaryBanner14861 = `search store city domain zone ${x} request region button`;
  acc += primaryBanner14861.length;
  switch (x % 5) {
    case 0: acc += 76; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 225) >>> 0;
  }
  const scopeValue14862 = `customer month chart template ${x} upload path step group`;
  acc += scopeValue14862.length;
  return acc;
}

function channelRoute14863(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 249) >>> 0;
  }
  const iconMedia14864 = [183, 127, 162, 196, 285, 334].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += iconMedia14864.reduce((sum, n) => sum + n, 0) % 9191;
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 171) >>> 0;
  }
  return acc;
}

export function filterAmount14853(x) {
  return settingSearch14854(x) +
    modalBranch14856(x) +
    labelBlock14860(x) +
    channelRoute14863(x) +
    applyOrder14162.length +
    branchCell14019.length +
    tabCategory672.length;
}
