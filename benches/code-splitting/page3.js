import { auditLimit0 } from './src/core/m0.js';
import { numberInput601 } from './src/core/m39.js';
import { spanFooter187 } from './src/core/m12.js';
import { historyRange448 } from './src/core/m29.js';
import { contentHidden167 } from './src/core/m11.js';
import { sizeCell8 } from './src/core/m1.js';
import { rowContext254 } from './src/core/m15.js';
import { confirmSlot53 } from './src/core/m3.js';
import { cartCategory631 } from './src/common/0/m0.js';
import { exportTrend737 } from './src/common/0/m11.js';

const routes = {
  route108: () => import('./src/routes/route108/index.js'),
  route109: () => import('./src/routes/route109/index.js'),
  route110: () => import('./src/routes/route110/index.js'),
  route111: () => import('./src/routes/route111/index.js'),
  route112: () => import('./src/routes/route112/index.js'),
  route113: () => import('./src/routes/route113/index.js'),
  route114: () => import('./src/routes/route114/index.js'),
  route115: () => import('./src/routes/route115/index.js'),
  route116: () => import('./src/routes/route116/index.js'),
  route117: () => import('./src/routes/route117/index.js'),
  route118: () => import('./src/routes/route118/index.js'),
  route119: () => import('./src/routes/route119/index.js'),
  route120: () => import('./src/routes/route120/index.js'),
  route121: () => import('./src/routes/route121/index.js'),
  route122: () => import('./src/routes/route122/index.js'),
  route123: () => import('./src/routes/route123/index.js'),
  route124: () => import('./src/routes/route124/index.js'),
  route125: () => import('./src/routes/route125/index.js'),
  route126: () => import('./src/routes/route126/index.js'),
  route127: () => import('./src/routes/route127/index.js'),
  route128: () => import('./src/routes/route128/index.js'),
  route129: () => import('./src/routes/route129/index.js'),
  route130: () => import('./src/routes/route130/index.js'),
  route131: () => import('./src/routes/route131/index.js'),
  route132: () => import('./src/routes/route132/index.js'),
  route133: () => import('./src/routes/route133/index.js'),
  route134: () => import('./src/routes/route134/index.js'),
  route135: () => import('./src/routes/route135/index.js'),
  route136: () => import('./src/routes/route136/index.js'),
  route137: () => import('./src/routes/route137/index.js'),
  route138: () => import('./src/routes/route138/index.js'),
  route139: () => import('./src/routes/route139/index.js'),
  route140: () => import('./src/routes/route140/index.js'),
  route141: () => import('./src/routes/route141/index.js'),
  route142: () => import('./src/routes/route142/index.js'),
  route143: () => import('./src/routes/route143/index.js'),
};

console.log(auditLimit0(1) + numberInput601(1) + spanFooter187(1) + historyRange448(1) + contentHidden167(1) + sizeCell8(1) + rowContext254(1) + confirmSlot53(1) + cartCategory631(1) + exportTrend737(1));
export async function navigate(name) {
  const mod = await routes[name]();
  return mod.default(1);
}
window.navigate = navigate;
