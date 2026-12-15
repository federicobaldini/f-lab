/** True when a LaTeX pass wrote auxiliary files that differ from the ones it read. */
export function needsAnotherPass(read: ReadonlyMap<string, Uint8Array>, written: ReadonlyMap<string, Uint8Array>): boolean {
  if (read.size !== written.size) return true
  for (const [name, data] of written) {
    const before = read.get(name)
    if (!before || before.length !== data.length || data.some((byte, i) => byte !== before[i])) return true
  }
  return false
}
