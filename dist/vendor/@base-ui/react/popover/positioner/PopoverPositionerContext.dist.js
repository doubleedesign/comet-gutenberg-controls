import formatErrorMessage from '../../../utils/formatErrorMessage.dist.js';
import * as React from 'react';

const PopoverPositionerContext = /*#__PURE__*/React.createContext(undefined);
function usePopoverPositionerContext() {
  const context = React.useContext(PopoverPositionerContext);
  if (!context) {
    throw new Error(formatErrorMessage(46));
  }
  return context;
}

export { PopoverPositionerContext, usePopoverPositionerContext };
//# sourceMappingURL=PopoverPositionerContext.dist.js.map
