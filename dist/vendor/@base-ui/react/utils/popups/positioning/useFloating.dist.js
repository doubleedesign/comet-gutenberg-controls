import * as React from 'react';
import { useIsoLayoutEffect } from '../../../../utils/useIsoLayoutEffect.dist.js';
import { useFloating } from '../../../../../@floating-ui/react-dom/dist/floating-ui.react-dom.dist.js';
import { isElement } from '../../../../../@floating-ui/utils/dist/floating-ui.utils.dom.dist.js';

/**
 * Provides data to position a floating element and context to add interactions.
 * The caller supplies the root store, which owns the reference and floating elements.
 * @see https://floating-ui.com/docs/useFloating
 */
function useBaseUIFloating(options) {
  const {
    rootStore: store
  } = options;
  const anchor = store.useState('anchor');
  const positionerElement = store.useState('positionerElement');
  const anchorElement = store.useState('anchorElement');
  const open = store.useState('open');
  const [positionerAnchor, setPositionerAnchor] = React.useState(null);
  const tree = store.useState('popupTree');
  const storeElements = React.useMemo(() => ({
    reference: anchor,
    floating: positionerElement
  }), [anchor, positionerElement]);
  const position = useFloating({
    ...options,
    elements: {
      ...storeElements,
      ...(positionerAnchor && {
        reference: positionerAnchor
      })
    }
  });
  const setPositionReference = React.useCallback(node => {
    const computedPositionReference = isElement(node) ? {
      getBoundingClientRect: () => node.getBoundingClientRect(),
      getClientRects: () => node.getClientRects(),
      contextElement: node
    } : node;
    // Keep the Positioner's anchor in state when the store also has an anchor, so the store's
    // doesn't replace it on future renders.
    setPositionerAnchor(computedPositionReference);
    position.refs.setReference(computedPositionReference);
  }, [position.refs]);
  const refs = React.useMemo(() => ({
    ...position.refs,
    setPositionReference
  }), [position.refs, setPositionReference]);
  const elements = React.useMemo(() => ({
    ...position.elements,
    domReference: anchorElement
  }), [position.elements, anchorElement]);
  const context = React.useMemo(() => ({
    ...position,
    open,
    refs,
    elements,
    rootStore: store
  }), [position, refs, elements, store, open]);
  useIsoLayoutEffect(() => {
    store.context.positioning = context;
    const node = tree?.getNode(store.select('popupNodeId'));
    if (node) {
      node.context = context;
    }
  });
  return React.useMemo(() => ({
    ...position,
    context,
    refs,
    elements
  }), [position, refs, elements, context]);
}

export { useBaseUIFloating };
//# sourceMappingURL=useFloating.dist.js.map
