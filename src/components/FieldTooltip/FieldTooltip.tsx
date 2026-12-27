//import { Popover } from '@wordpress/ui';
import { Icon, help } from '@wordpress/icons';
import { useState } from '@wordpress/element';

export const FieldTooltip = ({ tooltip }) => {
	const [ container, setContainer ] = useState<HTMLSpanElement | null>(null);

	if (!tooltip) {
		return null;
	}

	return (
		<span className="comet-field-tooltip" ref={ setContainer }>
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
