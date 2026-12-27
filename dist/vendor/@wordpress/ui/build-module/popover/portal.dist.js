import { forwardRef } from '@wordpress/element';
import { getWpCompatOverlaySlot } from '../utils/wp-compat-overlay-slot.dist.js';
import { jsx } from 'react/jsx-runtime';
import { PopoverPortal } from '../../../../@base-ui/react/popover/portal/PopoverPortal.dist.js';

// packages/ui/src/popover/portal.tsx
/**
* Used to apply custom portal behavior to `Popover`'s floating content.
* `container` defaults to the `@wordpress/ui` compat overlay slot.
*/
const Portal = forwardRef(function PopoverPortal$1({ container, ...restProps }, ref) {
	return /* @__PURE__ */ jsx(PopoverPortal, {
		container: container === void 0 ? getWpCompatOverlaySlot() : container,
		...restProps,
		ref
	});
});

export { Portal };
//# sourceMappingURL=portal.dist.js.map
