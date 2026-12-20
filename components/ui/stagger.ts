/** Reveal delay for siblings that enter together: 0, 80, 160… ms, reset every `perRow`. */
export function stagger(i: number, perRow = 4) {
  return (i % perRow) * 0.08;
}
