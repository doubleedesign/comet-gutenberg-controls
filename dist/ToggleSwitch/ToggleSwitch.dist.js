import { FieldTooltip } from '../FieldTooltip/FieldTooltip.dist.js';

const { ToggleControl } = wp.components;function ToggleSwitch({ label, tooltip, checked = false, onChange, ...rest }) {
    return (wp.element.createElement(ToggleControl, { className: "comet-toggle-switch", checked: checked, label: tooltip ? wp.element.createElement(wp.element.Fragment, null,
            wp.element.createElement("span", null, label),
            wp.element.createElement(FieldTooltip, { tooltip: tooltip })) : label, onChange: onChange, ...rest }));
}

export { ToggleSwitch };
//# sourceMappingURL=ToggleSwitch.dist.js.map
