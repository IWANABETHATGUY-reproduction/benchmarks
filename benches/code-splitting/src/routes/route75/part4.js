import { groupToken16614 } from './part5.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { fileTheme320 } from '../../core/m19.js';

function styleOwner16637(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 12;
  }
  const menuNotice16638 = (x * 48 + 524) % 136;
  acc += menuNotice16638 > 57 ? menuNotice16638 - 34 : menuNotice16638;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 25;
  }
  return acc;
}

function paddingUpload16639(x) {
  let acc = x;
  const groupCaption16640 = { title: 'trend config update', progress: 'merge', size: 61, enabled: false };
  acc += groupCaption16640.title.length + (groupCaption16640.enabled ? groupCaption16640.size : 1);
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  const flagTeam16641 = (x * 43 + 602) % 152;
  acc += flagTeam16641 > 46 ? flagTeam16641 - 19 : flagTeam16641;
  if (acc > 2942) {
    acc -= 240;
  } else {
    acc += 'margin index'.length;
  }
  try {
    acc += JSON.parse('{"border": 131}').image ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

class VisibleConfirm16642 {
  constructor(x) {
    this.x = x;
  }
  cursorClient() {
    const x = this.x;
    let acc = x;
    const monthMember16643 = (x * 96 + 733) % 222;
  acc += monthMember16643 > 97 ? monthMember16643 - 3 : monthMember16643;
    if (acc > 1945) {
    acc -= 188;
  } else {
    acc += 'padding'.length;
  }
    acc += this.entryChart();
    acc += this.mediaDebounce();
    return acc;
  }
  entryChart() {
    const x = this.x;
    let acc = x;
    const themeRule16644 = (x * 45 + 997) % 467;
  acc += themeRule16644 > 73 ? themeRule16644 - 28 : themeRule16644;
    const displayCategory16645 = (x * 91 + 557) % 137;
  acc += displayCategory16645 > 136 ? displayCategory16645 - 24 : displayCategory16645;
    return acc;
  }
  mediaDebounce() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 207) >>> 0;
  }
    const heightValue16646 = (x * 46 + 439) % 277;
  acc += heightValue16646 > 57 ? heightValue16646 - 4 : heightValue16646;
    return acc;
  }
}

function modalSupport16647(x) {
  let acc = x;
  if (acc > 463) {
    acc -= 556;
  } else {
    acc += 'score customer zone'.length;
  }
  if (acc > 3173) {
    acc -= 77;
  } else {
    acc += 'user marker amount'.length;
  }
  const widthTooltip16648 = [344, 311, 345, 62, 315, 90, 498, 67].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += widthTooltip16648.reduce((sum, n) => sum + n, 0) % 2042;
  const labelTag16649 = `track banner task parent ${x} pending section`;
  acc += labelTag16649.length;
  const cacheOffset16650 = new Map([['workspaceSpan', 1], ['dataSpan', 92], ['targetDevice', 34], ['chartMarker', 11]]);
  acc += (cacheOffset16650.get('workspaceSpan') ?? 0) + cacheOffset16650.size;
  return acc;
}

function frameOffset16651(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 39; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  const addressIndex16652 = [213, 390, 187, 292, 37, 149].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += addressIndex16652.reduce((sum, n) => sum + n, 0) % 3033;
  try {
    acc += JSON.parse('{"route": 945}').scale ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 21;
  }
  const limitLayout16653 = new Map([['commitSummary', 24], ['deltaAction', 20], ['commentFocus', 2], ['themeDialog', 20], ['limitChannel', 87]]);
  acc += (limitLayout16653.get('commitSummary') ?? 0) + limitLayout16653.size;
  const folderProject16654 = { title: 'score step month', caption: 'focus', size: 19, enabled: true };
  acc += folderProject16654.title.length + (folderProject16654.enabled ? folderProject16654.size : 6);
  const numberDrawer16655 = new Map([['cursorBatch', 68], ['headerSample', 89]]);
  acc += (numberDrawer16655.get('cursorBatch') ?? 0) + numberDrawer16655.size;
  return acc;
}

function detailVendor16656(x) {
  let acc = x;
  const applySearch16657 = new Map([['primaryZone', 85], ['inputPending', 85], ['sizeError', 4], ['vendorPrice', 36], ['addressComment', 1]]);
  acc += (applySearch16657.get('primaryZone') ?? 0) + applySearch16657.size;
  const cacheDelta16658 = [107, 294, 428, 51, 426, 209, 254].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += cacheDelta16658.reduce((sum, n) => sum + n, 0) % 7697;
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 30;
  }
  return acc;
}

export function rangeFolder16636(x) {
  return styleOwner16637(x) +
    paddingUpload16639(x) +
    new VisibleConfirm16642(x).cursorClient() +
    modalSupport16647(x) +
    frameOffset16651(x) +
    detailVendor16656(x) +
    groupToken16614.length +
    noticeStatus15708.length +
    pageEmail15718.length +
    fileTheme320.length;
}
