import * as React from 'react';

const ToolbarRootContext = /*#__PURE__*/React.createContext(undefined);
function useToolbarRootContext(optional) {
  const context = React.useContext(ToolbarRootContext);
  return context;
}

export { ToolbarRootContext, useToolbarRootContext };
//# sourceMappingURL=ToolbarRootContext.dist.js.map
