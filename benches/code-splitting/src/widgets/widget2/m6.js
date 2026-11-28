import { summaryHover4365 } from './m0.js';
import { editorOption4403 } from './m2.js';

function scheduleFile4811(x) {
  let acc = x;
  const clientBuffer4812 = `path ${x} tag`;
  acc += clientBuffer4812.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 21;
  }
  const searchDigest4813 = [440, 319, 36, 55, 226, 482, 408, 216].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += searchDigest4813.reduce((sum, n) => sum + n, 0) % 2266;
  try {
    acc += JSON.parse('{"caption": 373}').scope ?? 9;
  } catch {
    acc -= 1;
  }
  const ruleExport4814 = { title: 'date caption delete size', invoice: 'cell', size: 54, enabled: false };
  acc += ruleExport4814.title.length + (ruleExport4814.enabled ? ruleExport4814.size : 5);
  const domainMargin4815 = [265, 148, 389, 237, 135, 159].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += domainMargin4815.reduce((sum, n) => sum + n, 0) % 2555;
  return acc;
}

export function footerDocument4810(x) {
  return scheduleFile4811(x) +
    summaryHover4365.length +
    editorOption4403.length;
}
