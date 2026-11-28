import { selectUpdate19871 } from './part0.js';
import { sampleHeader549 } from '../../core/m35.js';

function billingStyle19892(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"feature": 422}').month ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 2635) {
    acc -= 448;
  } else {
    acc += 'role span'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 25;
  }
  try {
    acc += JSON.parse('{"shadow": 289}').shadow ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"query": 589}').frame ?? 3;
  } catch {
    acc -= 1;
  }
  const filterUpload19893 = new Map([['issueVisible', 96], ['cancelLayout', 34], ['exportMessage', 64], ['customerRoute', 18], ['dialogDevice', 32]]);
  acc += (filterUpload19893.get('issueVisible') ?? 0) + filterUpload19893.size;
  const sectionOrder19894 = (x * 61 + 835) % 74;
  acc += sectionOrder19894 > 62 ? sectionOrder19894 - 14 : sectionOrder19894;
  return acc;
}

function storeTitle19895(x) {
  let acc = x;
  const sessionMargin19896 = [367, 52, 69, 492, 68, 241, 188, 180].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sessionMargin19896.reduce((sum, n) => sum + n, 0) % 8481;
  if (acc > 994) {
    acc -= 515;
  } else {
    acc += 'asset screen hidden'.length;
  }
  const digestItem19897 = { title: 'limit check screen store', view: 'handle', size: 56, enabled: true };
  acc += digestItem19897.title.length + (digestItem19897.enabled ? digestItem19897.size : 3);
  try {
    acc += JSON.parse('{"modal": 155}').expand ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 1378) {
    acc -= 558;
  } else {
    acc += 'schedule vendor'.length;
  }
  if (acc > 1446) {
    acc -= 90;
  } else {
    acc += 'draft ticket region'.length;
  }
  return acc;
}

export function marginMode19891(x) {
  return billingStyle19892(x) +
    storeTitle19895(x) +
    selectUpdate19871.length +
    sampleHeader549.length;
}

export default function render(x) {
  return marginMode19891(x);
}
