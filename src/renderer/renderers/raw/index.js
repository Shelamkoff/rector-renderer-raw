// @ts-check
import { rawDataSchema } from '@shelamkoff/rector-model/shared/blockSchemas/raw.js'
import { mountEmbeddedHtml } from '../../../shared/embeddedHtml.js'
import { localeText } from '../locale.js'

/**
 * Raw HTML block renderer
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').RawBlock>}
 */
export function createRawRenderer(classPrefix, _locale) {
  /** @type {WeakMap<HTMLElement, {destroy():void}>} */
  const projections = new WeakMap()
  return {
    type: 'raw',
    schema: rawDataSchema,
    styles: [],

    /**
     * @param {import('@shelamkoff/rector-model/shared/blockDataTypes.js').RawBlock} block
     * @param {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineParser} _parseInline
     * @returns {HTMLElement}
     */
    render(block, _parseInline, context = { ownerDocument: globalThis.document }) {
      const wrapper = context.ownerDocument.createElement('div')
      wrapper.className = `${classPrefix}-raw`
      projections.set(wrapper, mountEmbeddedHtml(wrapper, block.data.html, {
        contentStyles: context.contentStyles,
        title: localeText(_locale, 'renderer.raw.content', 'HTML content'),
      }))
      return wrapper
    },
    destroy(element) { projections.get(element)?.destroy(); projections.delete(element) },
  }
}
