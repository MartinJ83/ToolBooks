let counter = 0;

// Unique id with a letter in front, e.g. newId("i") → "i1733220000000-1".
// The counter keeps two ids made in the same millisecond apart.
export const newId = (prefix: string) => `${prefix}${Date.now()}-${++counter}`;