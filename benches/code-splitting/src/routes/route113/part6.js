import { part7 } from './part7.js';
import { shared448 } from '../../shared4/shared448.js';
import { shared465 } from '../../shared4/shared465.js';
import { shared844 } from '../../shared8/shared844.js';
export function part6(x) { return part7(x) + shared448(x) + shared465(x) + shared844(x); }
