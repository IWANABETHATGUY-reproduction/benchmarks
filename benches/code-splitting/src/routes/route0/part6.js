import { metricInput5399 } from '../../features/area0/m1.js';
import { storeBound5632 } from '../../features/area0/m17.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

function limitMenu5964(x) {
  let acc = x;
  const queryContent5965 = `loader category ${x} slot target size version`;
  acc += queryContent5965.length;
  const regionTeam5966 = `export point screen address anchor ${x} feature group editor`;
  acc += regionTeam5966.length;
  const imageUpload5967 = [422, 49, 39, 308, 377, 172, 245].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += imageUpload5967.reduce((sum, n) => sum + n, 0) % 256;
  const userCell5968 = [437, 72, 397, 30, 385, 492].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += userCell5968.reduce((sum, n) => sum + n, 0) % 4339;
  const windowLimit5969 = `zone ${x} export amount popup`;
  acc += windowLimit5969.length;
  const modalUser5970 = (x * 87 + 72) % 458;
  acc += modalUser5970 > 147 ? modalUser5970 - 41 : modalUser5970;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 25;
  }
  return acc;
}

export function optionEditor5963(x) {
  return limitMenu5964(x) +
    metricInput5399.length +
    storeBound5632.length +
    badgeMerge5490.length +
    featureHistory5386.length +
    cartCategory631.length +
    auditLimit0.length;
}
