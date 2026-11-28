import { shared324 } from './src/shared3/shared324.js';
import { shared197 } from './src/shared1/shared197.js';
import { shared474 } from './src/shared4/shared474.js';
import { shared368 } from './src/shared3/shared368.js';
import { shared595 } from './src/shared5/shared595.js';
import { shared343 } from './src/shared3/shared343.js';
import { shared661 } from './src/shared6/shared661.js';
import { shared271 } from './src/shared2/shared271.js';
import { shared354 } from './src/shared3/shared354.js';
import { shared518 } from './src/shared5/shared518.js';

const routes = {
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
};

console.log(shared324(1) + shared197(1) + shared474(1) + shared368(1) + shared595(1) + shared343(1) + shared661(1) + shared271(1) + shared354(1) + shared518(1));
export async function navigate(name) { const mod = await routes[name](); return mod.default(1); }
window.navigate = navigate;
