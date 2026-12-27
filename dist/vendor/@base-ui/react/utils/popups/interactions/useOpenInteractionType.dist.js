import * as React from 'react';
import { useStableCallback } from '../../../../utils/useStableCallback.dist.js';
import { useEnhancedClickHandler } from '../../../../utils/useEnhancedClickHandler.dist.js';
import { ios } from '../../../../utils/platform/os.dist.js';

function useOpenMethodTriggerProps(open, setOpenMethod) {
  const handleTriggerClick = useStableCallback((_, interactionType) => {
    const isOpen = typeof open === 'function' ? open() : open;
    if (!isOpen) {
      setOpenMethod(interactionType || (
      // On iOS Safari, the hitslop around touch targets means tapping outside an element's
      // bounds does not fire `pointerdown` but does fire `mousedown`. The `interactionType`
      // will be "" in that case.
      ios ? 'touch' : ''));
    }
  });
  const {
    onClick,
    onPointerDown
  } = useEnhancedClickHandler(handleTriggerClick);
  return React.useMemo(() => ({
    onClick,
    onPointerDown
  }), [onClick, onPointerDown]);
}

export { useOpenMethodTriggerProps };
//# sourceMappingURL=useOpenInteractionType.dist.js.map
