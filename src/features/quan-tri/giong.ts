export const giong = (a: unknown, b: unknown): boolean => a === b || xep(a) === xep(b);
/** So hai khối dữ liệu không kể thứ tự trường. */
const xep = (x: unknown): string =>
  JSON.stringify(x, (_, v: unknown) =>
    typeof v === "object" && v !== null && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1)))
      : v,
  );
