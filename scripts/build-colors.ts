import { writeFile } from 'node:fs/promises';
import * as colors from '../themes/team581/colors.js';

function literal(value: unknown): string {
	if (value === null || typeof value !== 'object') return JSON.stringify(value);

	const source = Array.isArray(value)
		? `[${value.map(literal).join(',')}]`
		: `{${Object.entries(value)
				.map(([key, child]) => `${JSON.stringify(key)}:${literal(child)}`)
				.join(',')}}`;
	return Object.isFrozen(value) ? `Object.freeze(${source})` : source;
}

// Keep tsc's declarations, but replace its runtime palette calculation with the resolved exports.
const exports = Object.entries(colors).map(([name, value]) => `export const ${name} = ${literal(value)};`);
await writeFile(
	new URL('../themes/team581/colors.js', import.meta.url),
	['// @generated from colors.ts by pnpm build.', ...exports, ''].join('\n'),
);
