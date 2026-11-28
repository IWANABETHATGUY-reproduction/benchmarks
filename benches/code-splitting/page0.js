import { auditLimit0 } from './src/core/m0.js';
import { expandFeature24 } from './src/core/m2.js';
import { sizeCell8 } from './src/core/m1.js';
import { priceIndex304 } from './src/core/m18.js';
import { cursorToken87 } from './src/core/m5.js';
import { routePosition332 } from './src/core/m20.js';
import { optionEdge69 } from './src/core/m4.js';
import { deviceAction238 } from './src/core/m14.js';
import { cartCategory631 } from './src/common/0/m0.js';
import { teamFrame689 } from './src/common/0/m8.js';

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
};

console.log(auditLimit0(1) + expandFeature24(1) + sizeCell8(1) + priceIndex304(1) + cursorToken87(1) + routePosition332(1) + optionEdge69(1) + deviceAction238(1) + cartCategory631(1) + teamFrame689(1));
export async function navigate(name) {
  const mod = await routes[name]();
  return mod.default(1);
}
window.navigate = navigate;
