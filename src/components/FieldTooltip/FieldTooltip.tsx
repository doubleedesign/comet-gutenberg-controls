// import { Icon, help } from '@wordpress/icons';


export const FieldTooltip = ({ tooltip }) => {

	if (!tooltip) {
		return null;
	}

	return (
		<span className="comet-field-tooltip">
			{/*<Popover.Root>*/}
			{/*	<Popover.Trigger openOnHover delay={200} closeDelay={200} aria-label="More information">*/}
			{/*		<Icon icon={help} size={20} />*/}
			{/*	</Popover.Trigger>*/}
			{/*	<Popover.Popup portal={<Popover.Portal container={container} />} role="tooltip">*/}
			{/*		<Popover.Arrow />*/}
			{/*		<Popover.Description>*/}
			{/*			{tooltip}*/}
			{/*		</Popover.Description>*/}
			{/*	</Popover.Popup>*/}
			{/*</Popover.Root>*/}
		</span>
	);
};
