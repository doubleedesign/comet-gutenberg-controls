import * as React from 'react';
import { addEventListener } from '../../../../utils/addEventListener.dist.js';
import { mergeCleanups } from '../../../../utils/mergeCleanups.dist.js';
import { useIsoLayoutEffect } from '../../../../utils/useIsoLayoutEffect.dist.js';
import { useTimeout } from '../../../../utils/useTimeout.dist.js';
import { isElement } from '../../../../../@floating-ui/utils/dist/floating-ui.utils.dom.dist.js';
import { createChangeEventDetails } from '../../../internals/createBaseUIEventDetails.dist.js';
import { getHoverIntent } from './hoverIntent.dist.js';
import { triggerHover } from '../../../internals/reason-parts.dist.js';

/**
 * Provides hover interactions that should be attached to the popup's positioner element.
 */
function useHoverPopupInteraction(store, parameters = {}) {
  const {
    enabled = true,
    closeDelay: closeDelayProp = 0
  } = parameters;
  const open = store.useState('open');
  const positionerElement = store.useState('positionerElement');
  const anchorElement = store.useState('anchorElement');
  const tree = store.useState('popupTree');
  // The node whose open descendants keep this popup open: its own node, or for a popup that
  // doesn't register one, the node it's nested in.
  const nodeId = store.useState('popupNodeId');
  const parentNodeId = store.useState('popupParentNodeId');
  const ownerNodeId = nodeId ?? parentNodeId;
  const intent = getHoverIntent(store);
  const childClosedTimeout = useTimeout();
  useIsoLayoutEffect(() => {
    if (!open) {
      intent.reset();
    }
  }, [open, intent]);
  React.useEffect(() => () => {
    intent.cancelPendingOpen();
    intent.restoreOutsidePointerEvents();
  }, [intent]);
  useIsoLayoutEffect(() => {
    if (!enabled) {
      return undefined;
    }
    if (open && isElement(anchorElement) && positionerElement && intent.blockOutsidePointerEventsForPopup(anchorElement, positionerElement, tree, ownerNodeId)) {
      return intent.restoreOutsidePointerEvents;
    }
    return undefined;
  }, [enabled, open, anchorElement, positionerElement, intent, tree, ownerNodeId]);
  React.useEffect(() => {
    if (!enabled) {
      return undefined;
    }
    function hasParentChildren() {
      return !!(ownerNodeId && tree?.descendants(ownerNodeId).length);
    }
    function onFloatingMouseEnter() {
      intent.onPopupMouseEnter();
      childClosedTimeout.clear();
      tree?.events.off('nodeHoverClose', onNodeClosed);
    }
    function onFloatingMouseLeave(event) {
      if (hasParentChildren() && tree) {
        tree.events.on('nodeHoverClose', onNodeClosed);
        return;
      }
      intent.onPopupMouseLeave(event, closeDelayProp);
    }
    function onPopupPointerDown(event) {
      intent.onPopupPointerDown(event);
    }
    function onNodeClosed(event) {
      if (!tree || !ownerNodeId || hasParentChildren()) {
        return;
      }
      // Allow the mouseenter event to fire in case child was closed because mouse moved into parent.
      childClosedTimeout.start(0, () => {
        tree.events.off('nodeHoverClose', onNodeClosed);
        store.setOpen(false, createChangeEventDetails(triggerHover, event));
        tree.events.emit('nodeHoverClose', event);
      });
    }
    const floating = positionerElement;
    return mergeCleanups(floating && addEventListener(floating, 'mouseenter', onFloatingMouseEnter), floating && addEventListener(floating, 'mouseleave', onFloatingMouseLeave), floating && addEventListener(floating, 'pointerdown', onPopupPointerDown, true), () => {
      tree?.events.off('nodeHoverClose', onNodeClosed);
    });
  }, [enabled, positionerElement, store, closeDelayProp, intent, tree, ownerNodeId, childClosedTimeout]);
}

export { useHoverPopupInteraction };
//# sourceMappingURL=useHoverPopupInteraction.dist.js.map
