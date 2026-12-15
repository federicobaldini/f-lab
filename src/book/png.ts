/**
 * PNG encoder for opaque RGB images. `canvas.toBlob` always writes an alpha channel, which pdfTeX has
 * to unpack and split for every image; a plain RGB file is copied into the PDF as it is.
 */

const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c
})

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff
  for (const b of bytes) c = crcTable[(c ^ b) & 0xff]! ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type: string, data: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(data.length + 12)
  const view = new DataView(out.buffer)
  view.setUint32(0, data.length)
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i)
  out.set(data, 8)
  view.setUint32(data.length + 8, crc32(out.subarray(4, data.length + 8)))
  return out
}

/** Scanlines with the "Up" filter: figures have large areas where a row equals the one above. */
function scanlines(rgba: Uint8ClampedArray, width: number, height: number): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(height * (1 + 3 * width))
  let o = 0
  for (let y = 0; y < height; y++) {
    out[o++] = 2
    for (let x = 0; x < width; x++) {
      const i = 4 * (y * width + x)
      for (let k = 0; k < 3; k++) out[o++] = rgba[i + k]! - (y ? rgba[i + k - 4 * width]! : 0)
    }
  }
  return out
}

/** Encode RGBA pixels, ignoring alpha. */
export async function encodePng(rgba: Uint8ClampedArray, width: number, height: number): Promise<Uint8Array<ArrayBuffer>> {
  const header = new Uint8Array(13)
  const view = new DataView(header.buffer)
  view.setUint32(0, width)
  view.setUint32(4, height)
  header.set([8, 2, 0, 0, 0], 8) // 8 bits, RGB, no interlacing
  // "deflate" is the zlib format, which is what PNG stores.
  const stream = new Blob([scanlines(rgba, width, height)]).stream().pipeThrough(new CompressionStream('deflate'))
  const data = new Uint8Array(await new Response(stream).arrayBuffer())
  const signature = Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
  return new Uint8Array(await new Blob([signature, chunk('IHDR', header), chunk('IDAT', data), chunk('IEND', new Uint8Array())]).arrayBuffer())
}
