import { shared2 } from './shared2.js';
import { shared1 } from './shared1.js';
export function shared3(x) { return x + 3 + [shared2, shared1].length; }
