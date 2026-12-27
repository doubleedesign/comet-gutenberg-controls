const { useState } = wp.element;const FieldTooltip = ({ tooltip }) => {
    const [container, setContainer] = useState(null);
    if (!tooltip) {
        return null;
    }
    return (wp.element.createElement("span", { className: "comet-field-tooltip", ref: setContainer }));
};

export { FieldTooltip };
//# sourceMappingURL=FieldTooltip.dist.js.map
