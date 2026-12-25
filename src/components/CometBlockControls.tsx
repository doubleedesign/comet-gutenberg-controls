import { InspectorAdvancedControls, InspectorControls } from '@wordpress/block-editor';
import { LayoutControls } from './LayoutControls/LayoutControls';
import { ColorControls } from './ColorControls/ColorControls';
import { HtmlTag } from './HtmlTag/HtmlTag';
import { EditorControlProps } from './types';
import { GalleryControls } from './GalleryControls/GalleryControls';
import { BannerControls } from './BannerControls/BannerControls';
import { ColumnLayoutControls } from './ColumnLayoutControls/ColumnLayoutControls';
import { ComponentType } from '@wordpress/element';

export type CometBlockControlsProps = EditorControlProps & {
	BlockEdit: ComponentType<any>;
};

/**
 * Render the WordPress BlockEdit component with controls for custom attributes
 */
export function CometBlockControls({ BlockEdit, ...props }: CometBlockControlsProps) {
	return (
		<>
			<div className="comet-plugin-blocks-custom-controls">
				<InspectorControls>
					<LayoutControls {...props} />
					<ColumnLayoutControls {...props} attributes={{ ...props.attributes, qty: props?.attributes?.qty ?? 2 }} />
					<ColorControls {...props} />
					<BannerControls {...props} />
					<GalleryControls {...props} />
				</InspectorControls>
				<InspectorAdvancedControls>
					<HtmlTag {...props} />
				</InspectorAdvancedControls>
			</div>
			<BlockEdit {...props} />
		</>
	);
}