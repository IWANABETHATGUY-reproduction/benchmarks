import { fieldPath13407 } from './part5.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { markerCart1590 } from '../../common/1/m74.js';

class NoticePoint13416 {
  constructor(x) {
    this.x = x;
  }
  tabTheme() {
    const x = this.x;
    let acc = x;
    const chartCommit13417 = new Map([['reviewUser', 78], ['contentHover', 18], ['inputVendor', 86], ['recordSort', 5]]);
  acc += (chartCommit13417.get('reviewUser') ?? 0) + chartCommit13417.size;
    const panelCancel13418 = `email client tag ${x} select cursor item edge thread`;
  acc += panelCancel13418.length;
    const confirmQuota13419 = `image report banner layout locale ${x} report`;
  acc += confirmQuota13419.length;
    const badgePage13420 = `rule drawer border ${x} marker device export sort visible`;
  acc += badgePage13420.length;
    const roleTitle13421 = { title: 'buffer format', hover: 'row', size: 53, enabled: true };
  acc += roleTitle13421.title.length + (roleTitle13421.enabled ? roleTitle13421.size : 9);
    const cellUser13422 = [231, 323, 205, 170, 126, 97, 296].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += cellUser13422.reduce((sum, n) => sum + n, 0) % 9475;
    return acc;
  }
}

function ownerDrawer13423(x) {
  let acc = x;
  const markerItem13424 = [79, 220, 337, 176, 37, 0, 464].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += markerItem13424.reduce((sum, n) => sum + n, 0) % 679;
  const edgeAudit13425 = [315, 408, 191].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += edgeAudit13425.reduce((sum, n) => sum + n, 0) % 5769;
  const quotaQuery13426 = (x * 97 + 286) % 485;
  acc += quotaQuery13426 > 136 ? quotaQuery13426 - 14 : quotaQuery13426;
  const sourceConfig13427 = `popup ${x} point cancel image config`;
  acc += sourceConfig13427.length;
  return acc;
}

function issueScreen13428(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"share": 135}').history ?? 4;
  } catch {
    acc -= 1;
  }
  const progressShadow13429 = { title: 'draft share dashboard primary style', merge: 'address', size: 51, enabled: true };
  acc += progressShadow13429.title.length + (progressShadow13429.enabled ? progressShadow13429.size : 5);
  if (acc > 4515) {
    acc -= 591;
  } else {
    acc += 'invoice cancel branch audit'.length;
  }
  return acc;
}

function exportMonth13430(x) {
  let acc = x;
  const trackScreen13431 = { title: 'sample client margin rule toggle title', issue: 'email', size: 45, enabled: false };
  acc += trackScreen13431.title.length + (trackScreen13431.enabled ? trackScreen13431.size : 7);
  const assetChild13432 = new Map([['cancelProgress', 4], ['scheduleBadge', 35], ['numberAccount', 30], ['citySort', 10], ['memberMember', 92]]);
  acc += (assetChild13432.get('cancelProgress') ?? 0) + assetChild13432.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 20;
  }
  const positionPanel13433 = `badge pending index ${x} track`;
  acc += positionPanel13433.length;
  const sectionRate13434 = [69, 451, 12, 454, 431, 419, 62].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += sectionRate13434.reduce((sum, n) => sum + n, 0) % 1382;
  const regionCount13435 = (x * 6 + 581) % 422;
  acc += regionCount13435 > 31 ? regionCount13435 - 2 : regionCount13435;
  const inputIssue13436 = new Map([['searchHeight', 72], ['displayCaption', 13], ['editorSeries', 76], ['uploadVisible', 33]]);
  acc += (inputIssue13436.get('searchHeight') ?? 0) + inputIssue13436.size;
  const panelImage13437 = [495, 223, 151, 383, 330, 26].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += panelImage13437.reduce((sum, n) => sum + n, 0) % 8799;
  const cartPopup13438 = (x * 36 + 238) % 375;
  acc += cartPopup13438 > 6 ? cartPopup13438 - 16 : cartPopup13438;
  return acc;
}

class ParamTask13439 {
  constructor(x) {
    this.x = x;
  }
  headerImage() {
    const x = this.x;
    let acc = x;
    const badgeSample13440 = `count slot banner ${x} order email task mode config`;
  acc += badgeSample13440.length;
    acc += this.bannerDigest();
    acc += this.visibleBlock();
    return acc;
  }
  bannerDigest() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 15;
  }
    return acc;
  }
  visibleBlock() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 118) >>> 0;
  }
    return acc;
  }
}

export function borderSection13415(x) {
  return new NoticePoint13416(x).tabTheme() +
    ownerDrawer13423(x) +
    issueScreen13428(x) +
    exportMonth13430(x) +
    new ParamTask13439(x).headerImage() +
    fieldPath13407.length +
    groupContact12372.length +
    buttonConfig12381.length +
    supportCursor12434.length +
    markerCart1590.length;
}
