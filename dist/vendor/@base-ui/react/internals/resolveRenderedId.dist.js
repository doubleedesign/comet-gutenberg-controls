import * as React from 'react';
import { unwrapLazyRenderProp } from './useRenderElement.dist.js';

/**
 * Resolves an element's id using the same precedence as `useRenderElement`.
 * Returns `''` when the element renders with an explicitly empty id, which consumers must treat
 * as "no id" rather than falling back to the generated one, so ARIA relationships never reference
 * an id no element carries. Render callbacks are opaque and are expected to use the id passed to
 * them.
 */
function resolveRenderedId(props, fallbackId) {
  const render = unwrapLazyRenderProp(props.render);
  if (/*#__PURE__*/React.isValidElement(render)) {
    const renderProps = render.props;
    if (Object.hasOwn(renderProps, 'id')) {
      return renderProps.id ?? '';
    }
  }
  return props.id ?? fallbackId;
}

export { resolveRenderedId };
//# sourceMappingURL=resolveRenderedId.dist.js.map
