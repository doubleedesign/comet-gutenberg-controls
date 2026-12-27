import * as React from 'react';
import { DirectionContext } from '../internals/direction-context/DirectionContext.dist.js';
import { jsx } from 'react/jsx-runtime';

/**
 * Enables RTL behavior for Base UI components.
 *
 * Documentation: [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider)
 */
const DirectionProvider = function DirectionProvider(props) {
  const {
    direction = 'ltr'
  } = props;
  const contextValue = React.useMemo(() => ({
    direction
  }), [direction]);
  return /*#__PURE__*/jsx(DirectionContext.Provider, {
    value: contextValue,
    children: props.children
  });
};

export { DirectionProvider };
//# sourceMappingURL=DirectionProvider.dist.js.map
