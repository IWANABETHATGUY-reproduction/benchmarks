import { workspaceTeam25604 } from './part0.js';
import { amountSize411 } from '../../core/m25.js';

class FolderSession25635 {
  constructor(x) {
    this.x = x;
  }
  tokenSort() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 18;
  }
    const tagHover25636 = { title: 'preview score amount template rate handle', batch: 'slot', size: 4, enabled: true };
  acc += tagHover25636.title.length + (tagHover25636.enabled ? tagHover25636.size : 3);
    const bannerQuery25637 = new Map([['historyOption', 46], ['draftPolicy', 29], ['branchSheet', 37], ['headerDate', 71], ['editorRole', 14]]);
  acc += (bannerQuery25637.get('historyOption') ?? 0) + bannerQuery25637.size;
    try {
    acc += JSON.parse('{"project": 699}').bound ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function positionCursor25638(x) {
  let acc = x;
  if (acc > 4553) {
    acc -= 270;
  } else {
    acc += 'lookup mode'.length;
  }
  if (acc > 934) {
    acc -= 86;
  } else {
    acc += 'item tag child field'.length;
  }
  return acc;
}

export function emailCursor25634(x) {
  return new FolderSession25635(x).tokenSort() +
    positionCursor25638(x) +
    workspaceTeam25604.length +
    amountSize411.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget0/index.js');
  return emailCursor25634(x) + widget.default(x);
}
