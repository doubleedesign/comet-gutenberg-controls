import { useRenderElement } from '../internals/useRenderElement.dist.js';

/**
 * Renders a Base UI element.
 *
 * @public
 */
function useRender(params) {
  return useRenderElement(params.defaultTagName ?? 'div', params, params);
}

export { useRender };
//# sourceMappingURL=useRender.dist.js.map
