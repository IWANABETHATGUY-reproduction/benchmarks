import { menuHover16277 } from './part3.js';
import { balanceFeature15914 } from '../../features/area6/m16.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { quotaDevice724 } from '../../common/0/m9.js';
import { tagFlag130 } from '../../core/m8.js';

function rowDetail16287(x) {
  let acc = x;
  const editorCard16288 = (x * 36 + 502) % 180;
  acc += editorCard16288 > 133 ? editorCard16288 - 25 : editorCard16288;
  const policyView16289 = new Map([['pendingQuery', 14], ['boundPoint', 65]]);
  acc += (policyView16289.get('pendingQuery') ?? 0) + policyView16289.size;
  const iconTemplate16290 = (x * 16 + 454) % 12;
  acc += iconTemplate16290 > 157 ? iconTemplate16290 - 30 : iconTemplate16290;
  const tooltipFocus16291 = `sort draft category debounce ${x} billing address`;
  acc += tooltipFocus16291.length;
  if (acc > 437) {
    acc -= 248;
  } else {
    acc += 'channel footer field size'.length;
  }
  if (acc > 4844) {
    acc -= 278;
  } else {
    acc += 'locale focus quota'.length;
  }
  const mediaSession16292 = [275, 60, 209, 3, 93, 427].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += mediaSession16292.reduce((sum, n) => sum + n, 0) % 7839;
  const codeCancel16293 = { title: 'series collapse', cancel: 'format', size: 29, enabled: false };
  acc += codeCancel16293.title.length + (codeCancel16293.enabled ? codeCancel16293.size : 3);
  return acc;
}

export function pendingDomain16286(x) {
  return rowDetail16287(x) +
    menuHover16277.length +
    balanceFeature15914.length +
    versionMargin15736.length +
    quotaDevice724.length +
    tagFlag130.length;
}
