import * as React from 'react';
import { FloatingPortal } from '../../utils/popups/portal/FloatingPortal.dist.js';
import { usePopoverRootContext } from '../root/PopoverRootContext.dist.js';
import { PopoverPortalContext } from './PopoverPortalContext.dist.js';
import { jsx } from 'react/jsx-runtime';

const PopoverPortal = /*#__PURE__*/React.forwardRef(function PopoverPortal(props, forwardedRef) {
  const {
    keepMounted = false,
    ...portalProps
  } = props;
  const store = usePopoverRootContext();
  const mounted = store.useState('mounted');
  if (!mounted && !keepMounted) {
    return null;
  }
  return /*#__PURE__*/jsx(PopoverPortalContext.Provider, {
    value: keepMounted,
    children: /*#__PURE__*/jsx(FloatingPortal, {
      ref: forwardedRef,
      ...portalProps
    })
  });
});

export { PopoverPortal };
//# sourceMappingURL=PopoverPortal.dist.js.map
