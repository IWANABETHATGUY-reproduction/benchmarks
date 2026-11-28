import { shared453 } from './src/shared4/shared453.js';
import { shared330 } from './src/shared3/shared330.js';
import { shared786 } from './src/shared7/shared786.js';
import { shared120 } from './src/shared1/shared120.js';
import { shared459 } from './src/shared4/shared459.js';
import { shared589 } from './src/shared5/shared589.js';
import { shared172 } from './src/shared1/shared172.js';
import { shared894 } from './src/shared8/shared894.js';
import { shared947 } from './src/shared9/shared947.js';
import { shared445 } from './src/shared4/shared445.js';

const routes = {
  route0: () => import('./src/routes/route0/index.js'),
  route1: () => import('./src/routes/route1/index.js'),
  route2: () => import('./src/routes/route2/index.js'),
  route3: () => import('./src/routes/route3/index.js'),
  route4: () => import('./src/routes/route4/index.js'),
  route5: () => import('./src/routes/route5/index.js'),
  route6: () => import('./src/routes/route6/index.js'),
  route7: () => import('./src/routes/route7/index.js'),
  route8: () => import('./src/routes/route8/index.js'),
  route9: () => import('./src/routes/route9/index.js'),
  route10: () => import('./src/routes/route10/index.js'),
  route11: () => import('./src/routes/route11/index.js'),
  route12: () => import('./src/routes/route12/index.js'),
  route13: () => import('./src/routes/route13/index.js'),
  route14: () => import('./src/routes/route14/index.js'),
  route15: () => import('./src/routes/route15/index.js'),
  route16: () => import('./src/routes/route16/index.js'),
  route17: () => import('./src/routes/route17/index.js'),
  route18: () => import('./src/routes/route18/index.js'),
  route19: () => import('./src/routes/route19/index.js'),
  route20: () => import('./src/routes/route20/index.js'),
  route21: () => import('./src/routes/route21/index.js'),
  route22: () => import('./src/routes/route22/index.js'),
  route23: () => import('./src/routes/route23/index.js'),
  route24: () => import('./src/routes/route24/index.js'),
  route25: () => import('./src/routes/route25/index.js'),
  route26: () => import('./src/routes/route26/index.js'),
  route27: () => import('./src/routes/route27/index.js'),
  route28: () => import('./src/routes/route28/index.js'),
  route29: () => import('./src/routes/route29/index.js'),
  route30: () => import('./src/routes/route30/index.js'),
  route31: () => import('./src/routes/route31/index.js'),
  route32: () => import('./src/routes/route32/index.js'),
  route33: () => import('./src/routes/route33/index.js'),
  route34: () => import('./src/routes/route34/index.js'),
  route35: () => import('./src/routes/route35/index.js'),
  route36: () => import('./src/routes/route36/index.js'),
  route37: () => import('./src/routes/route37/index.js'),
  route38: () => import('./src/routes/route38/index.js'),
  route39: () => import('./src/routes/route39/index.js'),
};

console.log(shared453(1) + shared330(1) + shared786(1) + shared120(1) + shared459(1) + shared589(1) + shared172(1) + shared894(1) + shared947(1) + shared445(1));
export async function navigate(name) { const mod = await routes[name](); return mod.default(1); }
window.navigate = navigate;
