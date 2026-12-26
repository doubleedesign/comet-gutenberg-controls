import { ToggleGroupOption } from './ToggleGroupOption/ToggleGroupOption.dist.js';

const { __experimentalToggleGroupControl } = wp.components;function ToggleGroup({ label, value, onChange, options, ...rest }) {
    const ToggleGroupControl = __experimentalToggleGroupControl;
    return (wp.element.createElement(ToggleGroupControl, { className: "comet-toggle-group", isBlock: true, label: label, onChange: onChange, value: value, ...rest }, options.map((option) => (wp.element.createElement(ToggleGroupOption, { key: option.value, ...option })))));
}

export { ToggleGroup };
//# sourceMappingURL=ToggleGroup.dist.js.map
