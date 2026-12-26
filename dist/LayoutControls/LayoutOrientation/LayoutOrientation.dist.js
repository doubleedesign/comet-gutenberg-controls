import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import icon_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/icon/index.dist.js';
import arrow_down_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/arrow-down.dist.js';
import arrow_right_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/arrow-right.dist.js';

/* global wp */
const LayoutOrientation = ({ attributes, setAttributes }) => {
    if (!attributes?.orientation) {
        return null;
    }
    // We generally do not expect a component to support both "group layout" (grid or list) and orientation
    if (attributes?.layout) {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: "Orientation", onChange: (value) => setAttributes({ orientation: value }), value: attributes.orientation, options: [
            { label: wp.element.createElement(icon_default, { icon: arrow_right_default }), ariaLabel: 'Horizontal', value: 'horizontal' },
            { label: wp.element.createElement(icon_default, { icon: arrow_down_default }), ariaLabel: 'Vertical', value: 'vertical' }
        ] }));
};

export { LayoutOrientation };
//# sourceMappingURL=LayoutOrientation.dist.js.map
