import { shared986 } from './src/shared9/shared986.js';
import { shared758 } from './src/shared7/shared758.js';
import { shared25 } from './src/shared0/shared25.js';
import { shared774 } from './src/shared7/shared774.js';
import { shared708 } from './src/shared7/shared708.js';
import { shared936 } from './src/shared9/shared936.js';
import { shared650 } from './src/shared6/shared650.js';
import { shared810 } from './src/shared8/shared810.js';
import { shared329 } from './src/shared3/shared329.js';
import { shared287 } from './src/shared2/shared287.js';

const routes = {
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
  route180: () => import('./src/routes/route180/index.js'),
  route181: () => import('./src/routes/route181/index.js'),
  route182: () => import('./src/routes/route182/index.js'),
  route183: () => import('./src/routes/route183/index.js'),
  route184: () => import('./src/routes/route184/index.js'),
  route185: () => import('./src/routes/route185/index.js'),
  route186: () => import('./src/routes/route186/index.js'),
  route187: () => import('./src/routes/route187/index.js'),
  route188: () => import('./src/routes/route188/index.js'),
  route189: () => import('./src/routes/route189/index.js'),
  route190: () => import('./src/routes/route190/index.js'),
  route191: () => import('./src/routes/route191/index.js'),
  route192: () => import('./src/routes/route192/index.js'),
  route193: () => import('./src/routes/route193/index.js'),
  route194: () => import('./src/routes/route194/index.js'),
  route195: () => import('./src/routes/route195/index.js'),
  route196: () => import('./src/routes/route196/index.js'),
  route197: () => import('./src/routes/route197/index.js'),
  route198: () => import('./src/routes/route198/index.js'),
  route199: () => import('./src/routes/route199/index.js'),
};

console.log(shared986(1) + shared758(1) + shared25(1) + shared774(1) + shared708(1) + shared936(1) + shared650(1) + shared810(1) + shared329(1) + shared287(1));
export async function navigate(name) { const mod = await routes[name](); return mod.default(1); }
window.navigate = navigate;
