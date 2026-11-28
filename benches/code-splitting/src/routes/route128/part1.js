import { ticketFilter24371 } from './part2.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { supportTrack22969 } from '../../features/area10/m9.js';

function shareRate24386(x) {
  let acc = x;
  const ruleBuffer24387 = new Map([['zoneScale', 6], ['captionHistory', 59], ['scaleMember', 13], ['mediaRoute', 38]]);
  acc += (ruleBuffer24387.get('zoneScale') ?? 0) + ruleBuffer24387.size;
  const formatProgress24388 = new Map([['sheetError', 50], ['closeSummary', 69], ['modeChart', 86]]);
  acc += (formatProgress24388.get('sheetError') ?? 0) + formatProgress24388.size;
  const userImage24389 = new Map([['buttonCluster', 11], ['displaySelect', 20]]);
  acc += (userImage24389.get('buttonCluster') ?? 0) + userImage24389.size;
  const blockBound24390 = `pending city ${x} vendor limit ticket config city`;
  acc += blockBound24390.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 24;
  }
  const rowMenu24391 = [287, 420, 40, 183, 496, 200].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += rowMenu24391.reduce((sum, n) => sum + n, 0) % 5060;
  return acc;
}

function formatTrack24392(x) {
  let acc = x;
  const domainTemplate24393 = new Map([['hoverFooter', 78], ['dialogAsset', 57]]);
  acc += (domainTemplate24393.get('hoverFooter') ?? 0) + domainTemplate24393.size;
  if (acc > 2606) {
    acc -= 59;
  } else {
    acc += 'sort edge'.length;
  }
  if (acc > 3717) {
    acc -= 676;
  } else {
    acc += 'padding scale'.length;
  }
  return acc;
}

export function fieldBuffer24385(x) {
  return shareRate24386(x) +
    formatTrack24392(x) +
    ticketFilter24371.length +
    auditAccount22811.length +
    supportTrack22969.length;
}
