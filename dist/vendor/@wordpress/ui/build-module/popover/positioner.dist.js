import clsx from 'clsx';
import { forwardRef } from '@wordpress/element';
import resets_module_default from '../utils/css/resets.module.css.dist.js';
import style_module_default from './style.module.scss.dist.js';
import { jsx } from 'react/jsx-runtime';
import { PopoverPositioner } from '../../../../@base-ui/react/popover/positioner/PopoverPositioner.dist.js';

// packages/ui/src/popover/positioner.tsx
/**
* Used to apply custom positioning to `Popover`'s floating content.
*/
const Positioner = forwardRef(function PopoverPositioner$1({ align = "center", arrowPadding = 8, className, side = "bottom", sideOffset = 8, ...props }, ref) {
	return /* @__PURE__ */ jsx(PopoverPositioner, {
		ref,
		align,
		arrowPadding,
		side,
		sideOffset,
		...props,
		className: clsx(resets_module_default["box-sizing"], style_module_default.positioner, className)
	});
});

export { Positioner };
//# sourceMappingURL=positioner.dist.js.map
