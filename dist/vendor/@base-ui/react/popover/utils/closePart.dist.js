import * as React from 'react';
import { useStableCallback } from '../../../utils/useStableCallback.dist.js';

const ClosePartContext = /*#__PURE__*/React.createContext(undefined);
function useClosePartCount() {
  const [closePartCount, setClosePartCount] = React.useState(0);
  const register = useStableCallback(() => {
    setClosePartCount(count => count + 1);
    return () => setClosePartCount(count => count - 1);
  });
  return {
    register,
    hasClosePart: closePartCount > 0
  };
}

export { ClosePartContext, useClosePartCount };
//# sourceMappingURL=closePart.dist.js.map
