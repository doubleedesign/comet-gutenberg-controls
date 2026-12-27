import * as React from 'react';

const DirectionContext = /*#__PURE__*/React.createContext(undefined);
function useDirection() {
  const context = React.useContext(DirectionContext);
  return context?.direction ?? 'ltr';
}

export { DirectionContext, useDirection };
//# sourceMappingURL=DirectionContext.dist.js.map
