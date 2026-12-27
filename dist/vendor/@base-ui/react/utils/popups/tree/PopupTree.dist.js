import * as React from 'react';
import { useIsoLayoutEffect } from '../../../../utils/useIsoLayoutEffect.dist.js';
import { useRefWithInit } from '../../../../utils/useRefWithInit.dist.js';
import { PopupTreeRegistry } from './PopupTreeRegistry.dist.js';
import { jsx } from 'react/jsx-runtime';

const PopupTreeNodeContext = /*#__PURE__*/React.createContext(undefined);
const PopupTreeContext = /*#__PURE__*/React.createContext(null);
const usePopupParentNodeId = () => React.useContext(PopupTreeNodeContext) || null;

/**
 * Returns the nearest popup tree, if available.
 */
const usePopupTree = () => React.useContext(PopupTreeContext);

/**
 * Registers a node with the given id into the `PopupTree`, under the node this hook renders in.
 */
function useRegisterPopupNode(id) {
  const tree = usePopupTree();
  const parentId = usePopupParentNodeId();
  useIsoLayoutEffect(() => {
    if (!id) {
      return undefined;
    }
    const node = {
      id,
      parentId
    };
    tree?.addNode(node);
    return () => {
      tree?.removeNode(node);
    };
  }, [tree, id, parentId]);
}
/**
 * Provides parent node context for nested floating elements.
 * @see https://floating-ui.com/docs/FloatingTree
 * @internal
 */
function PopupTreeNode(props) {
  const {
    children,
    id
  } = props;
  return /*#__PURE__*/jsx(PopupTreeNodeContext.Provider, {
    value: id,
    children: children
  });
}
/**
 * Provides context for nested floating elements when they are not children of
 * each other on the DOM.
 * This is not necessary in all cases, except when there must be explicit communication between parent and child floating elements. It is necessary for:
 * - The `bubbles` option in the `useDismiss()` Hook
 * - Nested virtual list navigation
 * - Nested floating elements that each open on hover
 * - Custom communication between parent and child floating elements
 * @see https://floating-ui.com/docs/FloatingTree
 * @internal
 */
function PopupTree(props) {
  const {
    children
  } = props;
  const tree = useRefWithInit(() => new PopupTreeRegistry()).current;
  return /*#__PURE__*/jsx(PopupTreeContext.Provider, {
    value: tree,
    children: children
  });
}

export { PopupTree, PopupTreeContext, PopupTreeNode, usePopupParentNodeId, usePopupTree, useRegisterPopupNode };
//# sourceMappingURL=PopupTree.dist.js.map
