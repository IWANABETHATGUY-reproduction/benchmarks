import { updateHover266 } from './src/core/m16.js';
import { expandFeature24 } from './src/core/m2.js';
import { auditLimit0 } from './src/core/m0.js';
import { sizeCell8 } from './src/core/m1.js';
import { optionEdge69 } from './src/core/m4.js';
import { confirmSlot53 } from './src/core/m3.js';
import { spanFooter187 } from './src/core/m12.js';
import { tagFlag130 } from './src/core/m8.js';
import { itemSlot826 } from './src/common/0/m16.js';
import { cartCategory631 } from './src/common/0/m0.js';

const routes = {
  route144: () => import('./src/routes/route144/index.js'),
  route145: () => import('./src/routes/route145/index.js'),
  route146: () => import('./src/routes/route146/index.js'),
  route147: () => import('./src/routes/route147/index.js'),
  route148: () => import('./src/routes/route148/index.js'),
  route149: () => import('./src/routes/route149/index.js'),
  route150: () => import('./src/routes/route150/index.js'),
  route151: () => import('./src/routes/route151/index.js'),
  route152: () => import('./src/routes/route152/index.js'),
  route153: () => import('./src/routes/route153/index.js'),
  route154: () => import('./src/routes/route154/index.js'),
  route155: () => import('./src/routes/route155/index.js'),
  route156: () => import('./src/routes/route156/index.js'),
  route157: () => import('./src/routes/route157/index.js'),
  route158: () => import('./src/routes/route158/index.js'),
  route159: () => import('./src/routes/route159/index.js'),
  route160: () => import('./src/routes/route160/index.js'),
  route161: () => import('./src/routes/route161/index.js'),
  route162: () => import('./src/routes/route162/index.js'),
  route163: () => import('./src/routes/route163/index.js'),
  route164: () => import('./src/routes/route164/index.js'),
  route165: () => import('./src/routes/route165/index.js'),
  route166: () => import('./src/routes/route166/index.js'),
  route167: () => import('./src/routes/route167/index.js'),
  route168: () => import('./src/routes/route168/index.js'),
  route169: () => import('./src/routes/route169/index.js'),
  route170: () => import('./src/routes/route170/index.js'),
  route171: () => import('./src/routes/route171/index.js'),
  route172: () => import('./src/routes/route172/index.js'),
  route173: () => import('./src/routes/route173/index.js'),
  route174: () => import('./src/routes/route174/index.js'),
  route175: () => import('./src/routes/route175/index.js'),
  route176: () => import('./src/routes/route176/index.js'),
  route177: () => import('./src/routes/route177/index.js'),
  route178: () => import('./src/routes/route178/index.js'),
  route179: () => import('./src/routes/route179/index.js'),
};

console.log(updateHover266(1) + expandFeature24(1) + auditLimit0(1) + sizeCell8(1) + optionEdge69(1) + confirmSlot53(1) + spanFooter187(1) + tagFlag130(1) + itemSlot826(1) + cartCategory631(1));
export async function navigate(name) {
  const mod = await routes[name]();
  return mod.default(1);
}
window.navigate = navigate;
