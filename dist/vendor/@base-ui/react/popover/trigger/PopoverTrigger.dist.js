import formatErrorMessage from '../../../utils/formatErrorMessage.dist.js';
import * as React from 'react';
import { useStableCallback } from '../../../utils/useStableCallback.dist.js';
import { fastComponentRef } from '../../../utils/fastHooks.dist.js';
import { usePopoverRootContext } from '../root/PopoverRootContext.dist.js';
import { useButton } from '../../internals/use-button/useButton.dist.js';
import { pressableTriggerOpenStateMapping, triggerOpenStateMapping } from '../../utils/popups/popupStateMapping.dist.js';
import { useRenderElement } from '../../internals/useRenderElement.dist.js';
import { CLICK_TRIGGER_IDENTIFIER } from '../../internals/constants.dist.js';
import { safePolygon } from '../../utils/popups/interactions/safePolygon.dist.js';
import { useClick } from '../../utils/popups/interactions/useClick.dist.js';
import { useHoverTriggerInteraction } from '../../utils/popups/interactions/useHoverTriggerInteraction.dist.js';
import { OPEN_DELAY } from '../utils/constants.dist.js';
import { useBaseUiId } from '../../internals/useBaseUiId.dist.js';
import { FocusGuard } from '../../utils/popups/focus/FocusGuard.dist.js';
import { useTriggerDataForwarding } from '../../utils/popups/popupStoreUtils.dist.js';
import { usePopupHandleStore } from '../../utils/popups/usePopupHandleStore.dist.js';
import { useTriggerFocusGuards } from '../../utils/popups/useTriggerFocusGuards.dist.js';
import { useOpenMethodTriggerProps } from '../../utils/popups/interactions/useOpenInteractionType.dist.js';
import { jsxs, jsx } from 'react/jsx-runtime';

const PopoverTrigger = fastComponentRef(function PopoverTrigger(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    disabled = false,
    nativeButton = true,
    handle,
    payload,
    openOnHover = false,
    delay = OPEN_DELAY,
    closeDelay = 0,
    id: idProp,
    ...elementProps
  } = componentProps;
  const rootStore = usePopoverRootContext(true);
  const handleStore = usePopupHandleStore(handle);
  const store = handleStore ?? rootStore;
  if (!store) {
    throw new Error(formatErrorMessage(74));
  }
  const thisTriggerId = useBaseUiId(idProp);
  const isTriggerActive = store.useState('isTriggerActive', thisTriggerId);
  const isOpenedByThisTrigger = store.useState('isOpenedByTrigger', thisTriggerId);
  const popupId = store.useState('triggerPopupId', thisTriggerId);
  const triggerElementRef = React.useRef(null);
  const {
    registerTrigger,
    isMountedByThisTrigger
  } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
    payload,
    disabled,
    openOnHover,
    closeDelay
  });
  const isPressOpenedByThisTrigger = store.useState('isPressOpenedByTrigger', thisTriggerId);
  const isTouchPressOpen = store.useState('isTouchPressOpen', openOnHover);
  const hasFocusGuards = store.useState('hasTriggerFocusGuards', thisTriggerId);
  const hoverProps = useHoverTriggerInteraction(store, {
    enabled: !disabled && openOnHover && !isTouchPressOpen,
    mouseOnly: true,
    move: false,
    handleClose: safePolygon(),
    restMs: delay,
    delay: {
      close: closeDelay
    },
    triggerElementRef,
    isActiveTrigger: isTriggerActive
  });
  const getStickIfOpen = useStableCallback(() => store.context.stickIfOpen);
  const click = useClick(store, {
    stickIfOpen: getStickIfOpen
  });
  const interactionTypeProps = useOpenMethodTriggerProps(() => store.select('open'), interactionType => {
    store.set('openMethod', interactionType);
  });
  const rootTriggerProps = store.useState('triggerProps', isMountedByThisTrigger);
  const {
    getButtonProps,
    buttonRef
  } = useButton({
    disabled,
    native: nativeButton
  });
  const {
    handlePreFocusGuardFocus,
    handleFocusTargetFocus
  } = useTriggerFocusGuards(store, triggerElementRef);
  const state = {
    disabled,
    open: isOpenedByThisTrigger
  };
  const element = useRenderElement('button', componentProps, {
    state,
    ref: [buttonRef, forwardedRef, registerTrigger, triggerElementRef],
    props: [click.reference, hoverProps, rootTriggerProps, interactionTypeProps, {
      [CLICK_TRIGGER_IDENTIFIER]: '',
      id: thisTriggerId,
      'aria-haspopup': 'dialog',
      'aria-expanded': isOpenedByThisTrigger,
      'aria-controls': popupId
    }, elementProps, getButtonProps],
    stateAttributesMapping: isPressOpenedByThisTrigger ? pressableTriggerOpenStateMapping : triggerOpenStateMapping
  });

  // `element` keeps its position, so React keeps its DOM node when the focus guards mount.
  return /*#__PURE__*/jsxs(React.Fragment, {
    children: [hasFocusGuards && /*#__PURE__*/jsx(FocusGuard, {
      ref: store.context.beforeTriggerFocusGuardRef,
      onFocus: handlePreFocusGuardFocus
    }), element, hasFocusGuards && /*#__PURE__*/jsx(FocusGuard, {
      ref: store.context.triggerFocusTargetRef,
      onFocus: handleFocusTargetFocus
    })]
  });
});

export { PopoverTrigger };
//# sourceMappingURL=PopoverTrigger.dist.js.map
