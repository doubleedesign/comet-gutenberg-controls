import clsx from 'clsx';
import { forwardRef } from '@wordpress/element';
import { useMergeRefs } from '@wordpress/compose';
import { useDeprioritizedInitialFocus } from '../utils/use-deprioritized-initial-focus.dist.js';
import { renderSlotWithChildren } from '../utils/render-slot-with-children.dist.js';
import { PopoverValidationProvider } from './context.dist.js';
import { Portal } from './portal.dist.js';
import { Positioner } from './positioner.dist.js';
import style_module_default from './style.module.scss.dist.js';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { PopoverPopup } from '../../../../@base-ui/react/popover/popup/PopoverPopup.dist.js';
import { PopoverBackdrop } from '../../../../@base-ui/react/popover/backdrop/PopoverBackdrop.dist.js';

// packages/ui/src/popover/popup.tsx
const CLOSE_ATTR = "data-wp-ui-popover-close";
/**
* Renders the floating popup container for the popover content.
*
* Handles portal rendering, positioning relative to the anchor, collision
* avoidance, focus management, and optional backdrop. Use
* `portal={ <Popover.Portal container={ ... } /> }` for cross-document
* scenarios such as iframes, and `positioner={ <Popover.Positioner … /> }`
* to customize placement.
*/
const Popup = forwardRef(function PopoverPopup$1({ backdrop = false, children, className, portal, positioner, finalFocus, initialFocus, variant = "default", ...props }, ref) {
	const { resolvedInitialFocus, popupRef } = useDeprioritizedInitialFocus({
		initialFocus,
		deprioritizedAttributes: [CLOSE_ATTR]
	});
	const mergedPopupRef = useMergeRefs([ref, popupRef]);
	const useDefaultSurface = variant !== "unstyled";
	const validatedChildren = /* @__PURE__ */ jsx(PopoverValidationProvider, { children });
	const popupChildren = useDefaultSurface ? /* @__PURE__ */ jsx("div", {
		className: style_module_default.surface,
		children: validatedChildren
	}) : validatedChildren;
	const backdropElement = backdrop ? /* @__PURE__ */ jsx(PopoverBackdrop, { className: style_module_default.backdrop }) : null;
	const popupContent = /* @__PURE__ */ jsx(PopoverPopup, {
		ref: mergedPopupRef,
		initialFocus: resolvedInitialFocus,
		finalFocus,
		className: clsx(useDefaultSurface && style_module_default.popup, className),
		...props,
		children: popupChildren
	});
	const positionedPopup = renderSlotWithChildren(positioner, /* @__PURE__ */ jsx(Positioner, {}), popupContent);
	return renderSlotWithChildren(portal, /* @__PURE__ */ jsx(Portal, {}), /* @__PURE__ */ jsxs(Fragment, { children: [backdropElement, positionedPopup] }));
});

export { Popup };
//# sourceMappingURL=popup.dist.js.map
