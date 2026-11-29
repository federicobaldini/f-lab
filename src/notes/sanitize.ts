/**
 * Stored passage HTML is shown with v-html, and it may come from an imported file, so it
 * is reduced to the elements and attributes that prose and KaTeX output use.
 */
const TAGS = new Set([
  'span', 'div', 'p', 'em', 'strong', 'i', 'b', 'sub', 'sup', 'br', 'ol', 'ul', 'li', 'code',
  'h2', 'h3', 'h4', 'details', 'summary', 'svg', 'path', 'line', 'rect', 'g',
])
const ATTRS = new Set([
  'class', 'style', 'aria-hidden', 'width', 'height', 'viewbox', 'preserveaspectratio',
  'd', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'stroke-width',
])
const DROP = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template', 'math'])

export function sanitizePassage(html: string): string {
  const template = document.createElement('template')
  template.innerHTML = html
  const clean = (el: Element) => {
    for (const child of [...el.children]) {
      const tag = child.tagName.toLowerCase()
      if (DROP.has(tag)) {
        child.remove()
        continue
      }
      if (!TAGS.has(tag)) {
        child.replaceWith(document.createTextNode(child.textContent ?? ''))
        continue
      }
      for (const { name, value } of [...child.attributes]) {
        const n = name.toLowerCase()
        if (!ATTRS.has(n) || (n === 'style' && /url\(|expression|@import/i.test(value))) child.removeAttribute(name)
      }
      clean(child)
    }
  }
  const root = document.createElement('div')
  root.append(template.content)
  clean(root)
  return root.innerHTML
}
