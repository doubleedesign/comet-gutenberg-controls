import clsx from 'clsx';
import { forwardRef } from '@wordpress/element';
import style_module_default from './style.module.scss.dist.js';
import global_css_defense_module_default from '../utils/css/global-css-defense.module.css.dist.js';
import { useRender } from '../../../../@base-ui/react/use-render/useRender.dist.js';
import { mergeProps } from '../../../../@base-ui/react/merge-props/mergeProps.dist.js';

// packages/ui/src/text/text.tsx
/**
* A text component for rendering content with predefined typographic variants.
* Built on design tokens for consistent typography across the UI.
*/
const Text = forwardRef(function UnforwardedText({ variant = "body-md", render, className, ...props }, ref) {
	return useRender({
		render,
		defaultTagName: "span",
		ref,
		props: mergeProps(props, { className: clsx(style_module_default.text, global_css_defense_module_default.heading, global_css_defense_module_default.p, style_module_default[variant], className) })
	});
});

export { Text };
//# sourceMappingURL=text.dist.js.map
