import { forwardRef } from '@wordpress/element';
import { jsx } from 'react/jsx-runtime';
import { PopoverTrigger } from '../../../../@base-ui/react/popover/trigger/PopoverTrigger.dist.js';

// packages/ui/src/popover/trigger.tsx
/**
* Renders a button that toggles the popover popup when clicked.
*
* Renders as a `<button>` by default. Also supports hover-triggered
* popovers via the `openOnHover`, `delay`, and `closeDelay` props.
*/
const Trigger = forwardRef(function PopoverTrigger$1(props, ref) {
	return /* @__PURE__ */ jsx(PopoverTrigger, {
		ref,
		...props
	});
});

export { Trigger };
//# sourceMappingURL=trigger.dist.js.map
