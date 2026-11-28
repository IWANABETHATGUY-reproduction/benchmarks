import { optionEdge69 } from './src/core/m4.js';
import { tagFlag130 } from './src/core/m8.js';
import { auditLimit0 } from './src/core/m0.js';
import { countComment139 } from './src/core/m9.js';
import { badgeSection416 } from './src/core/m26.js';
import { cursorToken87 } from './src/core/m5.js';
import { expandFeature24 } from './src/core/m2.js';
import { sizeCell8 } from './src/core/m1.js';
import { cartCategory631 } from './src/common/0/m0.js';
import { totalUpload640 } from './src/common/0/m1.js';

const routes = {
  route72: () => import('./src/routes/route72/index.js'),
  route73: () => import('./src/routes/route73/index.js'),
  route74: () => import('./src/routes/route74/index.js'),
  route75: () => import('./src/routes/route75/index.js'),
  route76: () => import('./src/routes/route76/index.js'),
  route77: () => import('./src/routes/route77/index.js'),
  route78: () => import('./src/routes/route78/index.js'),
  route79: () => import('./src/routes/route79/index.js'),
  route80: () => import('./src/routes/route80/index.js'),
  route81: () => import('./src/routes/route81/index.js'),
  route82: () => import('./src/routes/route82/index.js'),
  route83: () => import('./src/routes/route83/index.js'),
  route84: () => import('./src/routes/route84/index.js'),
  route85: () => import('./src/routes/route85/index.js'),
  route86: () => import('./src/routes/route86/index.js'),
  route87: () => import('./src/routes/route87/index.js'),
  route88: () => import('./src/routes/route88/index.js'),
  route89: () => import('./src/routes/route89/index.js'),
  route90: () => import('./src/routes/route90/index.js'),
  route91: () => import('./src/routes/route91/index.js'),
  route92: () => import('./src/routes/route92/index.js'),
  route93: () => import('./src/routes/route93/index.js'),
  route94: () => import('./src/routes/route94/index.js'),
  route95: () => import('./src/routes/route95/index.js'),
  route96: () => import('./src/routes/route96/index.js'),
  route97: () => import('./src/routes/route97/index.js'),
  route98: () => import('./src/routes/route98/index.js'),
  route99: () => import('./src/routes/route99/index.js'),
  route100: () => import('./src/routes/route100/index.js'),
  route101: () => import('./src/routes/route101/index.js'),
  route102: () => import('./src/routes/route102/index.js'),
  route103: () => import('./src/routes/route103/index.js'),
  route104: () => import('./src/routes/route104/index.js'),
  route105: () => import('./src/routes/route105/index.js'),
  route106: () => import('./src/routes/route106/index.js'),
  route107: () => import('./src/routes/route107/index.js'),
};

console.log(optionEdge69(1) + tagFlag130(1) + auditLimit0(1) + countComment139(1) + badgeSection416(1) + cursorToken87(1) + expandFeature24(1) + sizeCell8(1) + cartCategory631(1) + totalUpload640(1));
export async function navigate(name) {
  const mod = await routes[name]();
  return mod.default(1);
}
window.navigate = navigate;
