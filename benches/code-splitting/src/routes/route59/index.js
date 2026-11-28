import { bannerCaption13987 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';
import { cursorToken87 } from '../../core/m5.js';

function drawerCode13996(x) {
  let acc = x;
  const rowTooltip13997 = `route record check color ${x} delta shift range`;
  acc += rowTooltip13997.length;
  const labelSample13998 = { title: 'action media label export comment scale', position: 'data', size: 26, enabled: false };
  acc += labelSample13998.title.length + (labelSample13998.enabled ? labelSample13998.size : 2);
  const countDisplay13999 = `badge query ${x} draft team delta billing`;
  acc += countDisplay13999.length;
  return acc;
}

export function editorEdge13995(x) {
  return drawerCode13996(x) +
    bannerCaption13987.length +
    expandFeature24.length +
    cursorToken87.length;
}

export default function render(x) {
  return editorEdge13995(x);
}
