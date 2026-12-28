/* global wp */
import { EditorControlProps } from '../../types';
import { ToggleGroup } from '../../ToggleGroup/ToggleGroup';
import { Icon, postList, grid } from '@wordpress/icons';
import { ToggleSwitch } from '../../ToggleSwitch/ToggleSwitch';

export type GroupLayoutProps = EditorControlProps & {
	attributes: {
		layout: 'list' | 'grid';
	}
};

export const GroupLayout = ({ attributes, setAttributes }: GroupLayoutProps) => {
	// TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
	if (!attributes?.layout) {
		return null;
	}

	 
	return (
		<>
			<ToggleGroup
				label="Group layout"
				help="Note: Items may stack on small viewports regardless of the layout selection."
				onChange={(value) => setAttributes({ layout: value })}
				value={attributes.layout}
				options={[
					{
						label: <Icon icon={postList} />,
						ariaLabel: 'List',
						value: 'list'
					},
					{
						label: <Icon icon={grid} />,
						ariaLabel: 'Grid',
						value: 'grid'
					}
				]}
			/>
			{'withImages' in attributes && (
				<ToggleSwitch
					label="Include featured images"
					checked={attributes.withImages}
					onChange={(value) => setAttributes({ withImages: value })}
				/>
			)}
		</>
	);
};
