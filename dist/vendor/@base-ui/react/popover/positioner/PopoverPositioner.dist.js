import * as React from 'react';
import { inertValue } from '../../../utils/inertValue.dist.js';
import { useRegisterPopupNode, PopupTreeNode } from '../../utils/popups/tree/PopupTree.dist.js';
import { usePopoverRootContext } from '../root/PopoverRootContext.dist.js';
import { PopoverPositionerContext } from './PopoverPositionerContext.dist.js';
import { usePopoverPortalContext } from '../portal/PopoverPortalContext.dist.js';
import { InternalBackdrop } from '../../utils/popups/InternalBackdrop.dist.js';
import { useTriggerSwitchTransition } from '../../internals/useTriggerSwitchTransition.dist.js';
import { usePopupPositioner } from '../../utils/popups/popupPositioner.dist.js';
import { useAnchoredPopupScrollLock } from '../../utils/popups/useAnchoredPopupScrollLock.dist.js';
import { jsxs, jsx } from 'react/jsx-runtime';
import { triggerHover } from '../../internals/reason-parts.dist.js';

const PopoverPositioner = /*#__PURE__*/React.forwardRef(function PopoverPositioner(componentProps, forwardedRef) {
  const store = usePopoverRootContext();
  const keepMounted = usePopoverPortalContext();
  const nodeId = store.useState('popupNodeId');
  useRegisterPopupNode(nodeId);
  const {
    element,
    positioning,
    open,
    mounted
  } = usePopupPositioner(store, componentProps, {
    forwardedRef,
    keepMounted
  });
  const openReason = store.useState('openChangeReason');
  const triggerElement = store.useState('activeTriggerElement');
  const modal = store.useState('modal');
  const openMethod = store.useState('openMethod');
  const positionerElement = store.useState('positionerElement');
  const domReference = store.useState('anchorElement');
  useTriggerSwitchTransition({
    store,
    domReference,
    positionerElement,
    open
  });
  const trueModalNonHover = modal === true && openReason !== triggerHover;
  useAnchoredPopupScrollLock(open && trueModalNonHover, openMethod === 'touch', positionerElement, triggerElement);
  return /*#__PURE__*/jsxs(PopoverPositionerContext.Provider, {
    value: positioning,
    children: [mounted && trueModalNonHover && /*#__PURE__*/jsx(InternalBackdrop, {
      inert: inertValue(!open),
      cutout: triggerElement
    }), /*#__PURE__*/jsx(PopupTreeNode, {
      id: nodeId,
      children: element
    })]
  });
});

export { PopoverPositioner };
//# sourceMappingURL=PopoverPositioner.dist.js.map
