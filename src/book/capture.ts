/**
 * Picture of a laid-out element, for the book built in the browser. The element is cloned into an
 * SVG <foreignObject> together with the styles and fonts of the page, and drawn to a canvas.
 */
import { encodePng } from './png'

/** Pixels per CSS pixel. A 600 px figure fills a 13 cm column, so this gives about 350 dpi. */
const SCALE = 3
const ROOT_FONT = 16

const dataUrls = new Map<string, Promise<string>>()
function dataUrl(url: string): Promise<string> {
  let result = dataUrls.get(url)
  if (!result) {
    result = fetch(url)
      .then((r) => r.blob())
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = () => reject(reader.error)
            reader.readAsDataURL(blob)
          }),
      )
    dataUrls.set(url, result)
  }
  return result
}

/** An SVG image cannot load anything, so fonts are embedded. WebKit does not zoom `rem`: make it px. */
const absolute = (css: string) => css.replace(/(\d*\.?\d+)rem\b/g, (_, n: string) => `${Number(n) * ROOT_FONT}px`)

async function pageStyles(): Promise<string> {
  const parts: (string | Promise<string>)[] = []
  for (const sheet of document.styleSheets)
    for (const rule of sheet.cssRules) {
      if (!(rule instanceof CSSFontFaceRule)) {
        parts.push(absolute(rule.cssText))
        continue
      }
      const file = /url\(["']?([^"')]+\.woff2[^"')]*)["']?\)/.exec(rule.cssText)
      if (!file) continue
      const url = new URL(file[1]!, sheet.href ?? location.href).href
      parts.push(dataUrl(url).then((data) => rule.cssText.replace(/src:[^;}]*/, `src: url("${data}") format("woff2")`)))
    }
  return (await Promise.all(parts)).join('\n')
}

/** A copy whose canvases and form controls show what the original shows. */
function snapshot(element: HTMLElement): HTMLElement {
  const clone = element.cloneNode(true) as HTMLElement
  const canvases = clone.querySelectorAll('canvas')
  element.querySelectorAll('canvas').forEach((canvas, i) => {
    const image = document.createElement('img')
    image.src = canvas.toDataURL()
    image.style.cssText = 'width:100%;height:100%;display:block'
    canvases[i]!.replaceWith(image)
  })
  const inputs = clone.querySelectorAll('input')
  element.querySelectorAll('input').forEach((input, i) => {
    inputs[i]!.toggleAttribute('checked', input.checked)
    inputs[i]!.setAttribute('value', input.value)
  })
  const selects = clone.querySelectorAll('select')
  element.querySelectorAll('select').forEach((select, i) => {
    for (const [k, option] of [...selects[i]!.options].entries()) option.toggleAttribute('selected', k === select.selectedIndex)
  })
  for (const styled of clone.querySelectorAll('[style]')) styled.setAttribute('style', absolute(styled.getAttribute('style')!))
  return clone
}

/** PNG of the contents of `sheet`. Its classes, and those of its parent, are kept for the styles. */
export async function capturePng(sheet: HTMLElement): Promise<Uint8Array<ArrayBuffer>> {
  const box = sheet.getBoundingClientRect()
  const width = Math.ceil(box.width) * SCALE
  const height = (Math.ceil(box.height) + 1) * SCALE
  const inherited = getComputedStyle(sheet)

  const frame = document.createElement('div')
  frame.className = sheet.parentElement?.className ?? ''
  // The scale is a CSS zoom: WebKit misplaces positioned elements when the SVG itself is scaled.
  frame.style.cssText = `margin:0;width:${Math.ceil(box.width)}px;zoom:${SCALE};color:${inherited.color};font-family:${inherited.fontFamily};font-size:${inherited.fontSize};line-height:${parseFloat(inherited.lineHeight) / parseFloat(inherited.fontSize) || 'normal'}`
  const style = document.createElement('style')
  style.textContent = await pageStyles()
  frame.append(style, snapshot(sheet))

  const xhtml = new XMLSerializer().serializeToString(frame)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" data-theme="light" width="${width}" height="${height}"><foreignObject width="${width}" height="${height}">${xhtml}</foreignObject></svg>`
  const image = new Image()
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  await image.decode()

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  // WebKit reports the image as ready before its fonts and inner images are: draw again after a pause.
  const passes = /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium/.test(navigator.userAgent) ? 3 : 1
  for (let i = 0; i < passes; i++) {
    if (i) await new Promise((r) => setTimeout(r, 120))
    context.fillStyle = '#fff'
    context.fillRect(0, 0, width, height)
    context.drawImage(image, 0, 0)
  }
  return encodePng(context.getImageData(0, 0, width, height).data, width, height)
}
