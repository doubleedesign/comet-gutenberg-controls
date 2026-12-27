import { forwardRef } from '@wordpress/element';
import { jsx } from 'react/jsx-runtime';
import { Text } from '../text/text.dist.js';
import { PopoverDescription } from '../../../../@base-ui/react/popover/description/PopoverDescription.dist.js';

// packages/ui/src/popover/description.tsx
/**
* Renders an optional paragraph that describes the popover content.
*
* The rendered element is linked to the popup via `aria-describedby`.
*/
const Description = forwardRef(function PopoverDescription$1({ children, ...props }, ref) {
	return /* @__PURE__ */ jsx(Text, {
		ref,
		variant: "body-md",
		render: /* @__PURE__ */ jsx(PopoverDescription, { ...props }),
		children
	});
});

export { Description };
//# sourceMappingURL=description.dist.js.map
