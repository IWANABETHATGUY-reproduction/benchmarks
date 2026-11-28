import { shared582 } from './src/shared5/shared582.js';
import { shared351 } from './src/shared3/shared351.js';
import { shared119 } from './src/shared1/shared119.js';
import { shared702 } from './src/shared7/shared702.js';
import { shared579 } from './src/shared5/shared579.js';
import { shared20 } from './src/shared0/shared20.js';
import { shared928 } from './src/shared9/shared928.js';
import { shared605 } from './src/shared6/shared605.js';
import { shared947 } from './src/shared9/shared947.js';
import { shared661 } from './src/shared6/shared661.js';

const routes = {
  route40: () => import('./src/routes/route40/index.js'),
  route41: () => import('./src/routes/route41/index.js'),
  route42: () => import('./src/routes/route42/index.js'),
  route43: () => import('./src/routes/route43/index.js'),
  route44: () => import('./src/routes/route44/index.js'),
  route45: () => import('./src/routes/route45/index.js'),
  route46: () => import('./src/routes/route46/index.js'),
  route47: () => import('./src/routes/route47/index.js'),
  route48: () => import('./src/routes/route48/index.js'),
  route49: () => import('./src/routes/route49/index.js'),
  route50: () => import('./src/routes/route50/index.js'),
  route51: () => import('./src/routes/route51/index.js'),
  route52: () => import('./src/routes/route52/index.js'),
  route53: () => import('./src/routes/route53/index.js'),
  route54: () => import('./src/routes/route54/index.js'),
  route55: () => import('./src/routes/route55/index.js'),
  route56: () => import('./src/routes/route56/index.js'),
  route57: () => import('./src/routes/route57/index.js'),
  route58: () => import('./src/routes/route58/index.js'),
  route59: () => import('./src/routes/route59/index.js'),
  route60: () => import('./src/routes/route60/index.js'),
  route61: () => import('./src/routes/route61/index.js'),
  route62: () => import('./src/routes/route62/index.js'),
  route63: () => import('./src/routes/route63/index.js'),
  route64: () => import('./src/routes/route64/index.js'),
  route65: () => import('./src/routes/route65/index.js'),
  route66: () => import('./src/routes/route66/index.js'),
  route67: () => import('./src/routes/route67/index.js'),
  route68: () => import('./src/routes/route68/index.js'),
  route69: () => import('./src/routes/route69/index.js'),
  route70: () => import('./src/routes/route70/index.js'),
  route71: () => import('./src/routes/route71/index.js'),
  route72: () => import('./src/routes/route72/index.js'),
  route73: () => import('./src/routes/route73/index.js'),
  route74: () => import('./src/routes/route74/index.js'),
  route75: () => import('./src/routes/route75/index.js'),
  route76: () => import('./src/routes/route76/index.js'),
  route77: () => import('./src/routes/route77/index.js'),
  route78: () => import('./src/routes/route78/index.js'),
  route79: () => import('./src/routes/route79/index.js'),
};

console.log(shared582(1) + shared351(1) + shared119(1) + shared702(1) + shared579(1) + shared20(1) + shared928(1) + shared605(1) + shared947(1) + shared661(1));
export async function navigate(name) { const mod = await routes[name](); return mod.default(1); }
window.navigate = navigate;
