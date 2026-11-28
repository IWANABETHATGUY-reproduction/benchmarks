import { borderUpload30092 } from '../../features/area14/m16.js';
import { anchorZone29912 } from '../../features/area14/m2.js';

function visibleFooter30562(x) {
  let acc = x;
  const featureChannel30563 = (x * 80 + 481) % 45;
  acc += featureChannel30563 > 70 ? featureChannel30563 - 14 : featureChannel30563;
  try {
    acc += JSON.parse('{"mode": 750}').padding ?? 7;
  } catch {
    acc -= 1;
  }
  const teamMember30564 = { title: 'banner comment image device label', comment: 'quota', size: 5, enabled: false };
  acc += teamMember30564.title.length + (teamMember30564.enabled ? teamMember30564.size : 6);
  return acc;
}

function optionBilling30565(x) {
  let acc = x;
  const cityOffset30566 = [253, 393, 28, 492, 189, 175, 153, 141].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += cityOffset30566.reduce((sum, n) => sum + n, 0) % 8789;
  const sessionDetail30567 = [8, 121, 55, 293, 145, 334, 3, 448].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sessionDetail30567.reduce((sum, n) => sum + n, 0) % 388;
  return acc;
}

export function checkAccount30561(x) {
  return visibleFooter30562(x) +
    optionBilling30565(x) +
    borderUpload30092.length +
    anchorZone29912.length;
}
