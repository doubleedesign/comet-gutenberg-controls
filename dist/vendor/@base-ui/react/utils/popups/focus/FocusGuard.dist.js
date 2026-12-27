import * as React from 'react';
import { useIsoLayoutEffect } from '../../../../utils/useIsoLayoutEffect.dist.js';
import { visuallyHidden } from '../../../../utils/visuallyHidden.dist.js';
import { jsx } from 'react/jsx-runtime';
import { voiceOver } from '../../../../utils/platform/screen-reader.dist.js';
import { webkit } from '../../../../utils/platform/engine.dist.js';

const FocusGuard = /*#__PURE__*/React.forwardRef(function FocusGuard(props, ref) {
  const [role, setRole] = React.useState();
  useIsoLayoutEffect(() => {
    // Unlike NVDA and JAWS, VoiceOver's virtual cursor triggers `onFocus` as
    // it moves — but only on focusable/role-button elements through WebKit's
    // NSAccessibility path. Setting `role="button"` lets the focus trap catch
    // the cursor.
    if (voiceOver && webkit) {
      setRole('button');
    }
  }, []);
  const restProps = {
    tabIndex: 0,
    // Role is only for VoiceOver
    role
  };
  return /*#__PURE__*/jsx("span", {
    ...props,
    ref: ref,
    style: visuallyHidden,
    "aria-hidden": role ? undefined : true,
    ...restProps,
    "data-base-ui-focus-guard": ""
  });
});

export { FocusGuard };
//# sourceMappingURL=FocusGuard.dist.js.map
