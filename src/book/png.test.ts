import { crc32, inflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { encodePng } from './png'

describe('encodePng', () => {
  it('writes an opaque RGB image that decodes to the same pixels', async () => {
    const [w, h] = [5, 4]
    const rgba = Uint8ClampedArray.from({ length: 4 * w * h }, (_, i) => (i * 37) % 256)
    const png = Buffer.from(await encodePng(rgba, w, h))
    expect(png.subarray(1, 4).toString()).toBe('PNG')

    const chunks = new Map<string, Buffer>()
    for (let at = 8; at < png.length; ) {
      const length = png.readUInt32BE(at)
      const body = png.subarray(at + 4, at + 8 + length)
      expect(png.readUInt32BE(at + 8 + length)).toBe(crc32(body))
      chunks.set(body.subarray(0, 4).toString(), body.subarray(4))
      at += 12 + length
    }
    expect([...chunks.keys()]).toEqual(['IHDR', 'IDAT', 'IEND'])
    expect([...chunks.get('IHDR')!]).toEqual([0, 0, 0, w, 0, 0, 0, h, 8, 2, 0, 0, 0])

    const rows = inflateSync(chunks.get('IDAT')!)
    const stride = 1 + 3 * w
    expect(rows).toHaveLength(stride * h)
    const decoded = new Uint8Array(3 * w * h)
    for (let y = 0; y < h; y++) {
      expect(rows[y * stride]).toBe(2)
      for (let i = 0; i < 3 * w; i++) decoded[3 * w * y + i] = rows[y * stride + 1 + i]! + (y ? decoded[3 * w * (y - 1) + i]! : 0)
    }
    expect([...decoded]).toEqual([...rgba].filter((_, i) => i % 4 !== 3))
  })
})
