import formatErrorMessage from '../../../utils/formatErrorMessage.dist.js';
import * as React from 'react';

const PopoverRootContext = /*#__PURE__*/React.createContext(undefined);
function usePopoverRootContext(optional) {
  const context = React.useContext(PopoverRootContext);
  if (context === undefined && !optional) {
    throw new Error(formatErrorMessage(47));
  }
  return context;
}

export { PopoverRootContext, usePopoverRootContext };
//# sourceMappingURL=PopoverRootContext.dist.js.map
