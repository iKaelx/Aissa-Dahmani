const map: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]

export function roman(value: number) {
  let rest = value
  let out = ''
  for (const [n, symbol] of map) {
    while (rest >= n) { out += symbol; rest -= n }
  }
  return out
}
