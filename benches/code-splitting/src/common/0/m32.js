import { auditLimit0 } from '../../core/m0.js';
import { layoutMargin119 } from '../../core/m7.js';

function menuContact1061(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 30;
  }
  const pickerLoader1062 = `toggle cache draft device status ${x} view border edge`;
  acc += pickerLoader1062.length;
  try {
    acc += JSON.parse('{"point": 905}').code ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function hoverRange1063(x) {
  let acc = x;
  const activeCluster1064 = new Map([['issueDelete', 58], ['rangeQuery', 64]]);
  acc += (activeCluster1064.get('issueDelete') ?? 0) + activeCluster1064.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 20;
  }
  const versionDelta1065 = [284, 117, 361, 362, 201, 492].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += versionDelta1065.reduce((sum, n) => sum + n, 0) % 6685;
  const sourceRange1066 = [439, 127, 322, 140, 434, 162].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += sourceRange1066.reduce((sum, n) => sum + n, 0) % 1484;
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  return acc;
}

function metricTarget1067(x) {
  let acc = x;
  const pickerUpload1068 = { title: 'option asset bound', child: 'item', size: 40, enabled: false };
  acc += pickerUpload1068.title.length + (pickerUpload1068.enabled ? pickerUpload1068.size : 6);
  return acc;
}

export function amountItem1060(x) {
  return menuContact1061(x) +
    hoverRange1063(x) +
    metricTarget1067(x) +
    auditLimit0.length +
    layoutMargin119.length;
}
