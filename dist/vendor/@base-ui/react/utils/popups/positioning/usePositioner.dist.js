import { popupStateMapping } from '../popupStateMapping.dist.js';
import { useRenderElement } from '../../../internals/useRenderElement.dist.js';
import { getDisabledMountTransitionStyles } from '../../../internals/getDisabledMountTransitionStyles.dist.js';

/**
 * Renders the shared outer Positioner element used by popup components.
 * Applies the common role, hidden state, transition styles, state attributes, and optional inert styling.
 */
function usePositioner(componentProps, state, {
  styles,
  transitionStatus,
  props,
  refs,
  hidden,
  inert = false
}) {
  const style = {
    ...styles
  };
  if (inert) {
    style.pointerEvents = 'none';
  }
  return useRenderElement('div', componentProps, {
    state,
    ref: refs,
    props: [{
      role: 'presentation',
      hidden,
      style
    }, getDisabledMountTransitionStyles(transitionStatus), props],
    stateAttributesMapping: popupStateMapping
  });
}

export { usePositioner };
//# sourceMappingURL=usePositioner.dist.js.map
