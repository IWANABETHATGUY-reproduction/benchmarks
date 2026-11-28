import { part6 } from './part6.js';
import { shared128 } from '../../shared1/shared128.js';
import { shared274 } from '../../shared2/shared274.js';
import { shared375 } from '../../shared3/shared375.js';
export function part5(x) { return part6(x) + shared128(x) + shared274(x) + shared375(x); }
