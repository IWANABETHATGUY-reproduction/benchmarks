import { shared89 } from './src/shared0/shared89.js';
import { shared608 } from './src/shared6/shared608.js';
import { shared568 } from './src/shared5/shared568.js';
import { shared646 } from './src/shared6/shared646.js';
import { shared169 } from './src/shared1/shared169.js';
import { shared953 } from './src/shared9/shared953.js';
import { shared304 } from './src/shared3/shared304.js';
import { shared816 } from './src/shared8/shared816.js';
import { shared274 } from './src/shared2/shared274.js';

const routes = {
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
};

console.log(shared89(1) + shared608(1) + shared568(1) + shared646(1) + shared169(1) + shared953(1) + shared304(1) + shared816(1) + shared274(1));
export async function navigate(name) { const mod = await routes[name](); return mod.default(1); }
window.navigate = navigate;
