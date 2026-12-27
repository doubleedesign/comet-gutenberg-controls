// import { Icon, help } from '@wordpress/icons';
const FieldTooltip = ({ tooltip }) => {
    if (!tooltip) {
        return null;
    }
    return (wp.element.createElement("span", { className: "comet-field-tooltip" }));
};

export { FieldTooltip };
//# sourceMappingURL=FieldTooltip.dist.js.map
