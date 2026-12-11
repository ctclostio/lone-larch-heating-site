// Unique, build-deterministic ids for SVG defs that may appear more than once per page.
let counter = 0;
export const uid = (prefix: string) => `${prefix}-${++counter}`;
