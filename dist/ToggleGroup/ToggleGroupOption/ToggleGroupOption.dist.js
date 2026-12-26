const { __experimentalToggleGroupControlOption } = wp.components;function ToggleGroupOption({ label, value, showTooltip, ariaLabel, ...rest }) {
    const ToggleGroupControlOption = __experimentalToggleGroupControlOption;
    return (wp.element.createElement(ToggleGroupControlOption, { label: label, value: value, showTooltip: showTooltip || typeof label !== 'string', "aria-label": ariaLabel, ...rest }));
}

export { ToggleGroupOption };
//# sourceMappingURL=ToggleGroupOption.dist.js.map
