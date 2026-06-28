/** Render a [number, number] range as "a–b" or just "a" when both ends are equal. */
export function fmtRange(r: readonly [number, number], dp = 1): string {
  const a = parseFloat(r[0].toFixed(dp));
  const b = parseFloat(r[1].toFixed(dp));
  return a === b ? String(a) : `${a}–${b}`;
}
