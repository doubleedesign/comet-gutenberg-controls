import * as React from 'react';
import { addEventListener } from '../../../../utils/addEventListener.dist.js';
import { mergeCleanups } from '../../../../utils/mergeCleanups.dist.js';
import { useStableCallback } from '../../../../utils/useStableCallback.dist.js';
import { useValueAsRef } from '../../../../utils/useValueAsRef.dist.js';
import { contains } from '../../../../utils/shadowDom.dist.js';
import { isElement } from '../../../../../@floating-ui/utils/dist/floating-ui.utils.dom.dist.js';
import { getHoverIntent } from './hoverIntent.dist.js';
import { triggerHover } from '../../../internals/reason-parts.dist.js';

const EMPTY_REF = {
  current: null
};

/**
 * Provides hover interactions that should be attached to trigger elements.
 */
function useHoverTriggerInteraction(store, props = {}) {
  const {
    enabled = true,
    delay = 0,
    handleClose = null,
    mouseOnly = false,
    restMs = 0,
    move = true,
    triggerElementRef = EMPTY_REF,
    isActiveTrigger = true,
    getHandleCloseContext,
    shouldOpen: shouldOpenProp,
    guardStaleOpen = false
  } = props;
  const {
    events
  } = store.context;
  const intent = getHoverIntent(store);
  const isHoverCloseActiveRef = React.useRef(false);
  const handleCloseRef = useValueAsRef(handleClose);
  const delayRef = useValueAsRef(delay);
  const restMsRef = useValueAsRef(restMs);
  const enabledRef = useValueAsRef(enabled);
  const shouldOpenRef = useValueAsRef(shouldOpenProp);
  const checkShouldOpen = useStableCallback(() => {
    return shouldOpenRef.current?.() !== false;
  });
  if (isActiveTrigger) {
    // eslint-disable-next-line no-underscore-dangle
    intent.handleCloseOptions = handleClose?.__options;
  }

  // Clears the timers and the safe polygon when the trigger unmounts or moves to another store,
  // such as a detached trigger moving from its handle's fallback store to the Root's.
  React.useEffect(() => () => {
    intent.cancelPendingOpen();
    intent.stopSafePolygon();
  }, [intent]);

  // When closing before opening, clear the delay timeouts to cancel it
  // from showing.
  React.useEffect(() => {
    if (!enabled) {
      return undefined;
    }
    function onOpenChangeLocal(details) {
      if (!details.open) {
        isHoverCloseActiveRef.current = details.reason === triggerHover;
        intent.cancel();
      } else {
        isHoverCloseActiveRef.current = false;
      }
    }
    events.on('openChange', onOpenChangeLocal);
    return () => {
      events.off('openChange', onOpenChangeLocal);
    };
  }, [enabled, events, intent]);
  React.useEffect(() => {
    if (!enabled) {
      return undefined;
    }
    const trigger = triggerElementRef.current ?? (isActiveTrigger ? store.select('anchorElement') : null);
    if (!isElement(trigger)) {
      return undefined;
    }
    const options = {
      delay: delayRef,
      restMs: restMsRef,
      handleClose: handleCloseRef,
      enabled: enabledRef,
      isHoverCloseActive: isHoverCloseActiveRef,
      triggerElementRef,
      mouseOnly,
      shouldOpen: checkShouldOpen,
      getHandleCloseContext
    };
    function onMouseEnter(event) {
      intent.onTriggerMouseEnter(event, options);
    }
    function onMouseLeave(event) {
      intent.onTriggerMouseLeave(event, options);
    }

    // Backup cancellation for Chrome's dropped `mouseleave` — see `guardStaleOpen`.
    function onMouseOut(event) {
      if (contains(trigger, event.relatedTarget)) {
        return; // moved within the trigger's own subtree
      }
      intent.cancelPendingOpen();
    }
    return mergeCleanups(move && addEventListener(trigger, 'mousemove', onMouseEnter, {
      once: true
    }), addEventListener(trigger, 'mouseenter', onMouseEnter), addEventListener(trigger, 'mouseleave', onMouseLeave), guardStaleOpen && addEventListener(trigger, 'mouseout', onMouseOut));
  }, [delayRef, store, enabled, handleCloseRef, intent, isActiveTrigger, mouseOnly, move, restMsRef, triggerElementRef, enabledRef, getHandleCloseContext, checkShouldOpen, guardStaleOpen]);
  return React.useMemo(() => {
    if (!enabled) {
      return undefined;
    }
    function setPointerRef(event) {
      intent.pointerType = event.pointerType;
    }
    return {
      onPointerDown: setPointerRef,
      onPointerEnter: setPointerRef,
      onMouseMove(event) {
        intent.onTriggerMouseMove(event, {
          restMs: restMsRef,
          mouseOnly,
          shouldOpen: checkShouldOpen
        });
      }
    };
  }, [enabled, intent, mouseOnly, restMsRef, checkShouldOpen]);
}

export { useHoverTriggerInteraction };
//# sourceMappingURL=useHoverTriggerInteraction.dist.js.map
