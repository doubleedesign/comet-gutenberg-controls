import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import { Icon, arrowRight, arrowDown } from '@wordpress/icons';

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
            { label: wp.element.createElement(Icon, { icon: arrowRight }), ariaLabel: 'Horizontal', value: 'horizontal' },
            { label: wp.element.createElement(Icon, { icon: arrowDown }), ariaLabel: 'Vertical', value: 'vertical' }
        ] }));
};

export { LayoutOrientation };
//# sourceMappingURL=LayoutOrientation.dist.js.map
