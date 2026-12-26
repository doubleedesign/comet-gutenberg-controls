import { ToggleControl } from '@wordpress/components';
// @ts-ignore
import type { ToggleControlProps } from '@wordpress/components/src/toggle-control/types';
import { FieldTooltip } from '../FieldTooltip/FieldTooltip';

export type ToggleSwitchProps = ToggleControlProps & {
	tooltip?: string;
	checked?: boolean;
};

export function ToggleSwitch({ label, tooltip, checked = false, onChange, ...rest }: ToggleSwitchProps) {
	return (
		<ToggleControl
			className="comet-toggle-switch"
			checked={checked}
			label={tooltip ? <><span>{label}</span><FieldTooltip tooltip={tooltip}/></> : label}
			onChange={onChange}
			{...rest}
		/>
	);
}
