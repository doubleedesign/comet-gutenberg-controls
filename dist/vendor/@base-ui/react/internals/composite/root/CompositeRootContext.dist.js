import * as React from 'react';

const CompositeRootContext = /*#__PURE__*/React.createContext(undefined);
function useCompositeRootContext(optional) {
  const context = React.useContext(CompositeRootContext);
  return context;
}

export { CompositeRootContext, useCompositeRootContext };
//# sourceMappingURL=CompositeRootContext.dist.js.map
