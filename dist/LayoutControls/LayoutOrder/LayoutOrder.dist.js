import { Icon, arrowRight, arrowLeft } from '@wordpress/icons';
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
            { label: wp.element.createElement(Icon, { icon: arrowRight }), ariaLabel: 'Left to Right', value: 'row' },
            { label: wp.element.createElement(Icon, { icon: arrowLeft }), ariaLabel: 'Right to Left', value: 'row-reverse' },
        ] }));
};

export { LayoutOrder };
//# sourceMappingURL=LayoutOrder.dist.js.map
