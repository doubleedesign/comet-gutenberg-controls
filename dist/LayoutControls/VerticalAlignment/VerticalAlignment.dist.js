import { ToggleGroup } from '../../ToggleGroup/ToggleGroup.dist.js';
import { Icon, justifyTop, justifyCenterVertical, justifyBottom } from '@wordpress/icons';

/* global wp */
const VerticalAlignment = ({ attributes, setAttributes }) => {
    // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
    if (!attributes?.vAlign) {
        return null;
    }
    // We generally do not expect a component to support both "group layout" (grid or list) and vertical alignment
    if (attributes?.layout) {
        return null;
    }
    return (wp.element.createElement(ToggleGroup, { label: "Vertical alignment", onChange: (value) => setAttributes({ vAlign: value }), value: attributes.vAlign, options: [
            {
                label: wp.element.createElement(Icon, { icon: justifyTop }),
                value: 'start',
                ariaLabel: 'Top'
            },
            {
                label: wp.element.createElement(Icon, { icon: justifyCenterVertical }),
                value: 'center',
                ariaLabel: 'Middle'
            },
            {
                label: wp.element.createElement(Icon, { icon: justifyBottom }),
                value: 'end',
                ariaLabel: 'Bottom'
            }
        ] }));
};

export { VerticalAlignment };
//# sourceMappingURL=VerticalAlignment.dist.js.map
