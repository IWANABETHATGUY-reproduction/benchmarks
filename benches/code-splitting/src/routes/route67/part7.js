import { part8 } from './part8.js';
import { shared256 } from '../../shared2/shared256.js';
import { shared447 } from '../../shared4/shared447.js';
import { shared606 } from '../../shared6/shared606.js';
export function part7(x) { return part8(x) + shared256(x) + shared447(x) + shared606(x); }
