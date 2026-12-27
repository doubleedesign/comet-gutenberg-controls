import * as React from 'react';
import { isHTMLElement } from '../../../../@floating-ui/utils/dist/floating-ui.utils.dom.dist.js';
import { FloatingFocusManager } from '../../utils/popups/focus/FloatingFocusManager.dist.js';
import { useHoverPopupInteraction } from '../../utils/popups/interactions/useHoverPopupInteraction.dist.js';
import { usePopoverRootContext } from '../root/PopoverRootContext.dist.js';
import { usePopoverPositionerContext } from '../positioner/PopoverPositionerContext.dist.js';
import { popupTransitionStateMapping } from '../../utils/popups/popupStateMapping.dist.js';
import { useOpenChangeComplete } from '../../internals/useOpenChangeComplete.dist.js';
import { useRenderElement } from '../../internals/useRenderElement.dist.js';
import { COMPOSITE_KEYS } from '../../internals/composite/composite.dist.js';
import { useToolbarRootContext } from '../../toolbar/root/ToolbarRootContext.dist.js';
import { getDisabledMountTransitionStyles } from '../../internals/getDisabledMountTransitionStyles.dist.js';
import { useClosePartCount, ClosePartContext } from '../utils/closePart.dist.js';
import { createDefaultInitialFocus, FOCUSABLE_POPUP_PROPS } from '../../utils/popups/popupStoreUtils.dist.js';
import { jsx } from 'react/jsx-runtime';
import { triggerHover } from '../../internals/reason-parts.dist.js';

const PopoverPopup = /*#__PURE__*/React.forwardRef(function PopoverPopup(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    initialFocus,
    finalFocus,
    id: idProp,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const positioner = usePopoverPositionerContext();
  const insideToolbar = useToolbarRootContext() != null;
  const {
    register: registerClosePart,
    hasClosePart
  } = useClosePartCount();
  const open = store.useState('open');
  const openMethod = store.useState('openMethod');
  const instantType = store.useState('instantType');
  const transitionStatus = store.useState('transitionStatus');
  const popupProps = store.useState('popupProps');
  const titleId = store.useState('titleElementId');
  const descriptionId = store.useState('descriptionElementId');
  const modal = store.useState('modal');
  const mounted = store.useState('mounted');
  const openReason = store.useState('openChangeReason');
  const activeTriggerElement = store.useState('activeTriggerElement');
  const defaultPopupId = store.useState('defaultPopupId');
  const disabled = store.useState('disabled');
  const openOnHover = store.useState('openOnHover');
  const closeDelay = store.useState('closeDelay');
  useOpenChangeComplete({
    open,
    ref: store.context.popupRef,
    onComplete() {
      if (open) {
        store.context.onOpenChangeComplete?.(true);
      }
    }
  });
  useHoverPopupInteraction(store, {
    enabled: openOnHover && !disabled,
    closeDelay
  });
  const resolvedInitialFocus = initialFocus === undefined ? createDefaultInitialFocus(store.context.popupRef) : initialFocus;
  const focusManagerModal = modal !== false && hasClosePart;
  store.useSyncedValue('focusManagerModal', focusManagerModal);
  const setPopupElement = store.useStateSetter('popupElement');
  const state = {
    open,
    side: positioner.side,
    align: positioner.align,
    instant: instantType,
    transitionStatus
  };
  const element = useRenderElement('div', componentProps, {
    state,
    ref: [forwardedRef, store.context.popupRef, setPopupElement],
    props: [popupProps, {
      id: idProp ?? defaultPopupId,
      role: 'dialog',
      ...FOCUSABLE_POPUP_PROPS,
      'aria-labelledby': titleId,
      'aria-describedby': descriptionId,
      onKeyDown(event) {
        // A portal `container` inside the toolbar puts the popup in its DOM, where the toolbar
        // can't tell the popup's keys apart from its own.
        if (insideToolbar && COMPOSITE_KEYS.has(event.key)) {
          event.stopPropagation();
        }
      }
    }, getDisabledMountTransitionStyles(transitionStatus), elementProps],
    stateAttributesMapping: popupTransitionStateMapping
  });
  return /*#__PURE__*/jsx(FloatingFocusManager, {
    store: store,
    openInteractionType: openMethod,
    modal: focusManagerModal,
    disabled: !mounted || openReason === triggerHover,
    initialFocus: resolvedInitialFocus,
    returnFocus: finalFocus,
    restoreFocus: "popup",
    getInsideElements: () => [store.context.beforeTriggerFocusGuardRef.current],
    previousFocusableElement: isHTMLElement(activeTriggerElement) ? activeTriggerElement : undefined,
    nextFocusableElement: store.context.triggerFocusTargetRef,
    beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
    children: /*#__PURE__*/jsx(ClosePartContext.Provider, {
      value: registerClosePart,
      children: element
    })
  });
});

export { PopoverPopup };
//# sourceMappingURL=PopoverPopup.dist.js.map
