import { sizeTeam14006 } from '../../features/area5/m1.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { sampleCount14143 } from '../../features/area5/m9.js';

function expandReport15171(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 31;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 25;
  }
  const planEditor15172 = `profile locale data folder ${x} hover profile tag`;
  acc += planEditor15172.length;
  const cardSort15173 = { title: 'commit focus value team buffer', range: 'preview', size: 39, enabled: false };
  acc += cardSort15173.title.length + (cardSort15173.enabled ? cardSort15173.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 28;
  }
  return acc;
}

function frameNumber15174(x) {
  let acc = x;
  const contentMode15175 = [189, 400, 18, 479, 347, 483].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += contentMode15175.reduce((sum, n) => sum + n, 0) % 958;
  if (acc > 2705) {
    acc -= 174;
  } else {
    acc += 'primary focus'.length;
  }
  const iconNotice15176 = [394, 210, 71, 11, 422, 443].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += iconNotice15176.reduce((sum, n) => sum + n, 0) % 4738;
  if (acc > 4630) {
    acc -= 347;
  } else {
    acc += 'status balance format'.length;
  }
  return acc;
}

function labelDetail15177(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"tag": 289}').child ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 781) {
    acc -= 387;
  } else {
    acc += 'loader feature image margin'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 21;
  }
  return acc;
}

export function selectCategory15170(x) {
  return expandReport15171(x) +
    frameNumber15174(x) +
    labelDetail15177(x) +
    sizeTeam14006.length +
    domainFilter14037.length +
    sampleCount14143.length;
}
