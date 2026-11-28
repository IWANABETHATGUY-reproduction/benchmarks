import { timerTab17506 } from './m1.js';
import { optionEdge69 } from '../../core/m4.js';

function confirmMedia17710(x) {
  let acc = x;
  const profileDigest17711 = new Map([['pageApply', 2], ['panelRange', 40], ['requestNumber', 69], ['sourceBanner', 27]]);
  acc += (profileDigest17711.get('pageApply') ?? 0) + profileDigest17711.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 17;
  }
  const cacheBuffer17712 = new Map([['hiddenIssue', 22], ['pixelModel', 68], ['templateSpan', 45], ['bannerMerge', 3], ['filterImage', 10]]);
  acc += (cacheBuffer17712.get('hiddenIssue') ?? 0) + cacheBuffer17712.size;
  const tokenSample17713 = `tag order index ${x} count link`;
  acc += tokenSample17713.length;
  try {
    acc += JSON.parse('{"entry": 282}').check ?? 1;
  } catch {
    acc -= 1;
  }
  const searchAudit17714 = `content ${x} feature version locale`;
  acc += searchAudit17714.length;
  return acc;
}

function errorInput17715(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 73) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 41) >>> 0;
  }
  const parentTrend17716 = { title: 'city table token cancel apply', email: 'category', size: 27, enabled: true };
  acc += parentTrend17716.title.length + (parentTrend17716.enabled ? parentTrend17716.size : 2);
  const noticeColumn17717 = (x * 3 + 280) % 296;
  acc += noticeColumn17717 > 100 ? noticeColumn17717 - 50 : noticeColumn17717;
  return acc;
}

function paddingSearch17718(x) {
  let acc = x;
  const taskCart17719 = { title: 'filter slot header', plan: 'bound', size: 33, enabled: false };
  acc += taskCart17719.title.length + (taskCart17719.enabled ? taskCart17719.size : 9);
  const valueUser17720 = (x * 87 + 491) % 272;
  acc += valueUser17720 > 134 ? valueUser17720 - 2 : valueUser17720;
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  try {
    acc += JSON.parse('{"error": 883}').list ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 3684) {
    acc -= 453;
  } else {
    acc += 'notice'.length;
  }
  return acc;
}

class CloseVisible17721 {
  constructor(x) {
    this.x = x;
  }
  cancelField() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 28;
  }
    try {
    acc += JSON.parse('{"lookup": 657}').status ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.projectQuota();
    return acc;
  }
  projectQuota() {
    const x = this.x;
    let acc = x;
    const ruleDelete17722 = { title: 'input width display anchor', flag: 'contact', size: 55, enabled: false };
  acc += ruleDelete17722.title.length + (ruleDelete17722.enabled ? ruleDelete17722.size : 6);
    const indexQuery17723 = [139, 340, 93, 196, 377, 36, 298].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += indexQuery17723.reduce((sum, n) => sum + n, 0) % 9112;
    return acc;
  }
}

export function menuDialog17709(x) {
  return confirmMedia17710(x) +
    errorInput17715(x) +
    paddingSearch17718(x) +
    new CloseVisible17721(x).cancelField() +
    timerTab17506.length +
    optionEdge69.length;
}
