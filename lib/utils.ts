// Accept strings, numbers, booleans, null/undefined, arrays, or functions (the last are ignored —
// Base UI primitives allow a function form for className which we don't invoke here).
// eslint-disable-next-line
type AnyFn = (...args: unknown[]) => unknown;

type ClassValue =
 | string
 | number
 | boolean
 | undefined
 | null
 | AnyFn
 | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
 const out: string[] = [];
 const walk = (val: ClassValue): void => {
 if (!val && val !== 0) return;
 if (typeof val === 'string' || typeof val === 'number') {
 out.push(String(val));
 return;
 }
 if (Array.isArray(val)) {
 (val as ClassValue[]).forEach(walk);
 }
 // Functions and booleans are intentionally ignored.
 };
 inputs.forEach(walk);
 return out.join(' ');
}
