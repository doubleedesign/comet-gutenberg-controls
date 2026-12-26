const { __experimentalToggleGroupControl } = wp.components;function ToggleGroup({ label, value, onChange, ...rest }) {
    const ToggleGroupControl = __experimentalToggleGroupControl;
    return (wp.element.createElement(ToggleGroupControl, { className: "comet-toggle-group", __next40pxDefaultSize: true, isBlock: true, label: label, onChange: onChange, value: value, ...rest }));
}

export { ToggleGroup };
//# sourceMappingURL=ToggleGroup.dist.js.map
