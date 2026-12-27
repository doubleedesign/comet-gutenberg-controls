import * as React from 'react';
import { usePopoverPositionerContext } from '../positioner/PopoverPositionerContext.dist.js';
import { usePopoverRootContext } from '../root/PopoverRootContext.dist.js';
import { popupStateMapping } from '../../utils/popups/popupStateMapping.dist.js';
import { useRenderElement } from '../../internals/useRenderElement.dist.js';

/**
 * Displays an element positioned against the popover anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
 */
const PopoverArrow = /*#__PURE__*/React.forwardRef(function PopoverArrow(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const open = store.useState('open');
  const {
    arrowRef,
    side,
    align,
    arrowUncentered,
    arrowStyles
  } = usePopoverPositionerContext();
  const state = {
    open,
    side,
    align,
    uncentered: arrowUncentered
  };
  const element = useRenderElement('div', componentProps, {
    state,
    ref: [forwardedRef, arrowRef],
    props: [{
      style: arrowStyles,
      'aria-hidden': true
    }, elementProps],
    stateAttributesMapping: popupStateMapping
  });
  return element;
});

export { PopoverArrow };
//# sourceMappingURL=PopoverArrow.dist.js.map
