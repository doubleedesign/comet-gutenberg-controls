import formatErrorMessage from '../../../utils/formatErrorMessage.dist.js';
import * as React from 'react';

const PopoverPortalContext = /*#__PURE__*/React.createContext(undefined);
function usePopoverPortalContext() {
  const value = React.useContext(PopoverPortalContext);
  if (value === undefined) {
    throw new Error(formatErrorMessage(45));
  }
  return value;
}

export { PopoverPortalContext, usePopoverPortalContext };
//# sourceMappingURL=PopoverPortalContext.dist.js.map
