import { deltaReport19921 } from './part3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { sessionWindow19707 } from '../../features/area8/m33.js';

function billingInvoice19931(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 26) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 21;
  }
  const childAddress19932 = `border ${x} code item`;
  acc += childAddress19932.length;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  return acc;
}

function routeCount19933(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"result": 61}').width ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 17;
  }
  switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  const ruleScope19934 = [72, 374, 343, 78, 246, 116, 497, 355].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += ruleScope19934.reduce((sum, n) => sum + n, 0) % 8990;
  return acc;
}

export function routeActive19930(x) {
  return billingInvoice19931(x) +
    routeCount19933(x) +
    deltaReport19921.length +
    optionStatus19139.length +
    sessionWindow19707.length;
}
