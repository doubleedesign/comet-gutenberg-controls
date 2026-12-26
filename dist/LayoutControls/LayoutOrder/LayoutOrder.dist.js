import icon_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/icon/index.dist.js';
import arrow_left_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/arrow-left.dist.js';
import arrow_right_default from '../../node_modules/.pnpm/@wordpress_icons@21.2.1_@ty_30e5c96aacf363ba1ce3e30c8f873327/node_modules/@wordpress/icons/build-module/library/arrow-right.dist.js';
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';

/* global wp */
const LayoutOrder = ({ attributes, setAttributes }) => {
    if (!attributes?.order) {
        return null;
    }
    // We generally do not expect a component to support both "group layout" (grid or list) and order.
    // Order is for pretty specific use cases like "Copy + image"
    if (attributes?.layout) {
        return null;
    }
    // Similarly it doesn't make sense to offer L-R and R-L options of the layout is not horizontal
    if (attributes?.orientation && attributes.orientation !== 'horizontal') {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: "Order", onChange: (value) => setAttributes({ order: value }), value: attributes.order, options: [
            { label: wp.element.createElement(icon_default, { icon: arrow_right_default }), ariaLabel: 'Left to Right', value: 'row' },
            { label: wp.element.createElement(icon_default, { icon: arrow_left_default }), ariaLabel: 'Right to Left', value: 'row-reverse' },
        ] }));
};

export { LayoutOrder };
//# sourceMappingURL=LayoutOrder.dist.js.map
