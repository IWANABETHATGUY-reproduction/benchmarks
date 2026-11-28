import { shared1 } from './shared1.js';
import { shared2 } from './shared2.js';
export function shared5(x) { return x + 5 + [shared1, shared2].length; }
