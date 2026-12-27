import { clsx } from '../../../../clsx/dist/clsx.dist.js';
import { forwardRef, createElement } from '@wordpress/element';
import { jsx } from 'react/jsx-runtime';

/**
* @param {React.ComponentPropsWithoutRef<'path'>} props
*
* @return {React.JSX.Element} Path component
*/
const Path = (props) => createElement("path", props);
/**
* @param {React.ComponentPropsWithoutRef<'rect'>} props
*
* @return {React.JSX.Element} Rect component
*/
const Rect = (props) => createElement("rect", props);
const SVG = forwardRef(
	/**
	* @param {SVGProps}                          props isPressed indicates whether the SVG should appear as pressed.
	*                                                  Other props will be passed through to svg component.
	* @param {React.ForwardedRef<SVGSVGElement>} ref   The forwarded ref to the SVG element.
	*
	* @return {React.JSX.Element} Stop component
	*/
	({ className, isPressed, ...props }, ref) => {
		const appliedProps = {
			...props,
			className: clsx(className, { "is-pressed": isPressed }) || void 0,
			"aria-hidden": true,
			focusable: false
		};
		return /* @__PURE__ */ jsx("svg", {
			...appliedProps,
			ref
		});
	}
);
SVG.displayName = "SVG";

export { Path, Rect, SVG };
//# sourceMappingURL=index.dist.js.map
