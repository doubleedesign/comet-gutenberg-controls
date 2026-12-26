import { FieldTooltip } from '../../FieldTooltip/FieldTooltip.dist.js';
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import { Icon, justifyLeft, justifyCenter, justifyRight } from '@wordpress/icons';

/* global wp */
const HorizontalAlignment = ({ attributes, setAttributes }) => {
    if (!attributes?.hAlign) {
        return null;
    }
    if (attributes.layout && attributes.layout === 'list') {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: wp.element.createElement(wp.element.Fragment, null,
            "Horizontal Alignment",
            wp.element.createElement(FieldTooltip, { tooltip: 'How to align the content if it does not take up the full width of the container' })), "aria-label": "Horizontal alignment", onChange: (value) => setAttributes({ hAlign: value }), value: attributes.hAlign, options: [
            { label: wp.element.createElement(Icon, { icon: justifyLeft }), value: 'start', ariaLabel: 'Left' },
            { label: wp.element.createElement(Icon, { icon: justifyCenter }), value: 'center', ariaLabel: 'Center' },
            { label: wp.element.createElement(Icon, { icon: justifyRight }), value: 'end', ariaLabel: 'Right' }
        ] }));
};

export { HorizontalAlignment };
//# sourceMappingURL=HorizontalAlignment.dist.js.map
