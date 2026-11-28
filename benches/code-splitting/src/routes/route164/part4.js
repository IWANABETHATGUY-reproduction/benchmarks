import { regionDomain29506 } from './part5.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';
import { invoiceClose28714 } from '../../features/area13/m26.js';
import { scopeReview678 } from '../../common/0/m7.js';

function pointVersion29530(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"delta": 345}').step ?? 5;
  } catch {
    acc -= 1;
  }
  const modeBilling29531 = (x * 3 + 427) % 378;
  acc += modeBilling29531 > 40 ? modeBilling29531 - 11 : modeBilling29531;
  const clientChannel29532 = `sheet ${x} cart option`;
  acc += clientChannel29532.length;
  const frameDomain29533 = (x * 39 + 885) % 183;
  acc += frameDomain29533 > 187 ? frameDomain29533 - 43 : frameDomain29533;
  const issueLimit29534 = new Map([['pendingAction', 21], ['imageQueue', 15]]);
  acc += (issueLimit29534.get('pendingAction') ?? 0) + issueLimit29534.size;
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  return acc;
}

function contactConfirm29535(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"context": 567}').email ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 3393) {
    acc -= 188;
  } else {
    acc += 'account'.length;
  }
  switch (x % 4) {
    case 0: acc += 17; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 194) >>> 0;
  }
  const policySelect29536 = `email view request ${x} issue date task record`;
  acc += policySelect29536.length;
  return acc;
}

function ownerSize29537(x) {
  let acc = x;
  const scaleModal29538 = [77, 75, 383, 180, 96].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += scaleModal29538.reduce((sum, n) => sum + n, 0) % 972;
  const applyEmail29539 = { title: 'vendor timer link', code: 'task', size: 44, enabled: true };
  acc += applyEmail29539.title.length + (applyEmail29539.enabled ? applyEmail29539.size : 9);
  const dataSheet29540 = `step ${x} owner banner address address`;
  acc += dataSheet29540.length;
  const issueVisible29541 = (x * 27 + 636) % 91;
  acc += issueVisible29541 > 89 ? issueVisible29541 - 1 : issueVisible29541;
  const sourceTag29542 = { title: 'date store layout email user feature', screen: 'policy', size: 17, enabled: false };
  acc += sourceTag29542.title.length + (sourceTag29542.enabled ? sourceTag29542.size : 9);
  return acc;
}

function supportEdge29543(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 31;
  }
  switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  const visibleSession29544 = [289, 90, 212, 211, 3, 170, 212].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += visibleSession29544.reduce((sum, n) => sum + n, 0) % 2468;
  return acc;
}

export function branchHandle29529(x) {
  return pointVersion29530(x) +
    contactConfirm29535(x) +
    ownerSize29537(x) +
    supportEdge29543(x) +
    regionDomain29506.length +
    pointQuery28298.length +
    fieldAmount28340.length +
    invoiceClose28714.length +
    scopeReview678.length;
}
