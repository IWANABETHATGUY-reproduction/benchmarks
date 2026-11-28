import { deletePath24184 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function childScope24217(x) {
  let acc = x;
  const clientTimer24218 = [190, 225, 424, 273].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += clientTimer24218.reduce((sum, n) => sum + n, 0) % 9335;
  const visibleContent24219 = new Map([['emailLookup', 94], ['expandBanner', 88], ['vendorRange', 47]]);
  acc += (visibleContent24219.get('emailLookup') ?? 0) + visibleContent24219.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 10;
  }
  const documentSupport24220 = `number batch query ${x} check entry sort`;
  acc += documentSupport24220.length;
  return acc;
}

function auditFeature24221(x) {
  let acc = x;
  const dialogRecord24222 = (x * 44 + 32) % 82;
  acc += dialogRecord24222 > 97 ? dialogRecord24222 - 31 : dialogRecord24222;
  try {
    acc += JSON.parse('{"expand": 716}').lookup ?? 8;
  } catch {
    acc -= 1;
  }
  const inputMonth24223 = new Map([['viewPrimary', 99], ['fieldEdge', 0], ['buttonChart', 87], ['bufferFilter', 25]]);
  acc += (inputMonth24223.get('viewPrimary') ?? 0) + inputMonth24223.size;
  const toggleAccount24224 = `query ${x} option address window badge delete`;
  acc += toggleAccount24224.length;
  return acc;
}

function pathFooter24225(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 30;
  }
  const pathRecord24226 = `action batch tab scale ${x} delta image span period email`;
  acc += pathRecord24226.length;
  const taskBatch24227 = new Map([['parentSelect', 55], ['indexHover', 19], ['fileComment', 3]]);
  acc += (taskBatch24227.get('parentSelect') ?? 0) + taskBatch24227.size;
  if (acc > 1186) {
    acc -= 423;
  } else {
    acc += 'record notice'.length;
  }
  const resultPrimary24228 = [231, 233, 33, 423, 244].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += resultPrimary24228.reduce((sum, n) => sum + n, 0) % 5032;
  const dashboardFile24229 = [205, 45, 459, 133, 69, 317].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += dashboardFile24229.reduce((sum, n) => sum + n, 0) % 9609;
  try {
    acc += JSON.parse('{"template": 603}').panel ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function contentLimit24216(x) {
  return childScope24217(x) +
    auditFeature24221(x) +
    pathFooter24225(x) +
    deletePath24184.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return contentLimit24216(x) + widget.default(x);
}
