import type { PDFDocumentProxy } from './pdf'

export function clampPage(page: number, count: number): number {
  if (!Number.isFinite(page) || count < 1) return 1
  return Math.min(count, Math.max(1, Math.round(page)))
}

export async function resolveOutlinePage(
  doc: Pick<PDFDocumentProxy, 'getDestination' | 'getPageIndex' | 'numPages'>,
  dest: unknown
): Promise<number> {
  try {
    const target = typeof dest === 'string' ? await doc.getDestination(dest) : dest
    if (!Array.isArray(target) || target[0] == null) return 1
    const ref = target[0]
    const index = typeof ref === 'number' ? ref : await doc.getPageIndex(ref)
    if (Number.isInteger(index) && index >= 0 && index < doc.numPages) return index + 1
  } catch {
    // Invalid bookmarks should not prevent opening the document.
  }
  return 1
}
