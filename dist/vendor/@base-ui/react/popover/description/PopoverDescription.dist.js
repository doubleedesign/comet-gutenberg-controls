import * as React from 'react';
import { usePopoverRootContext } from '../root/PopoverRootContext.dist.js';
import { useRenderElement } from '../../internals/useRenderElement.dist.js';
import { useRegisteredLabelId } from '../../utils/useRegisteredLabelId.dist.js';
import { useStoreIdSetter } from '../../utils/useStoreIdSetter.dist.js';

/**
 * A paragraph with additional information about the popover.
 * Renders a `<p>` element.
 *
 * Documentation: [Base UI Popover](https://base-ui.com/react/components/popover)
 */
const PopoverDescription = /*#__PURE__*/React.forwardRef(function PopoverDescription(componentProps, forwardedRef) {
  const {
    render,
    className,
    style,
    id: idProp,
    ...elementProps
  } = componentProps;
  const store = usePopoverRootContext();
  const setDescriptionId = useStoreIdSetter(store, 'descriptionElementId');
  const id = useRegisteredLabelId(componentProps, setDescriptionId);
  const element = useRenderElement('p', componentProps, {
    ref: forwardedRef,
    props: [{
      id
    }, elementProps]
  });
  return element;
});

export { PopoverDescription };
//# sourceMappingURL=PopoverDescription.dist.js.map
