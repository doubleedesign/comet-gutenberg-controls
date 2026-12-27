import * as React from 'react';
import { createElement } from 'react';
import { useMergedRefs, useMergedRefsN } from '../../utils/useMergedRefs.dist.js';
import { getReactElementRef } from '../../utils/getReactElementRef.dist.js';
import { mergeObjects } from '../../utils/mergeObjects.dist.js';
import { EMPTY_OBJECT } from '../../utils/empty.dist.js';
import { getStateAttributesProps } from './getStateAttributesProps.dist.js';
import { resolveClassName } from '../utils/resolveClassName.dist.js';
import { resolveStyle } from '../utils/resolveStyle.dist.js';
import { mergeClassNames, mergePropsN, mergeProps } from '../merge-props/mergeProps.dist.js';

/**
 * Renders a Base UI element.
 *
 * @param element The default HTML element to render. Can be overridden by the `render` prop.
 * @param componentProps An object containing the `render` and `className` props to be used for element customization. Other props are ignored.
 * @param params Additional parameters for rendering the element.
 */
function useRenderElement(element, componentProps, params = {}) {
  const {
    ref,
    props
  } = params;
  const state = params.state ?? EMPTY_OBJECT;

  // SAFETY: The `useMergedRefs` functions use a single hook to store the same value,
  // switching between them at runtime is safe. If this assertion fails, React will
  // throw at runtime anyway.
  // This also skips the `useMergedRefs` call on the server, which is fine because
  // refs are not used on the server side.
  /* eslint-disable react-hooks/rules-of-hooks */
  const canUseRefs = typeof document !== 'undefined';
  if (params.enabled === false) {
    if (canUseRefs) {
      // Called only to keep the hook order stable when disabled; the merged ref is unused.
      void useMergedRefs(null, null);
    }
    return null;
  }

  // A pending lazy element suspends when unwrapped, so it is left wrapped while disabled.
  const renderProp = unwrapLazyRenderProp(componentProps.render);
  const className = resolveClassName(componentProps.className, state);
  const style = resolveStyle(componentProps.style, state);

  // `getStateAttributesProps` returns a new object, so `outProps` is always mutable.
  const stateProps = getStateAttributesProps(state, params.stateAttributesMapping);
  const outProps = props ? {
    ...stateProps,
    ...resolveRenderFunctionProps(props)
  } : stateProps;
  if (canUseRefs) {
    outProps.ref = Array.isArray(ref) ? useMergedRefsN([outProps.ref, getReactElementRef(renderProp), ...ref]) : useMergedRefs(outProps.ref, getReactElementRef(renderProp), ref);
  }
  if (className !== undefined) {
    outProps.className = mergeClassNames(outProps.className, className);
  }
  if (style !== undefined) {
    outProps.style = mergeObjects(outProps.style, style);
  }
  return evaluateRenderProp(element, renderProp, outProps, state);
}
function resolveRenderFunctionProps(props) {
  if (Array.isArray(props)) {
    return mergePropsN(props);
  }
  return mergeProps(undefined, props);
}

// The symbol React uses internally for lazy components
// https://github.com/react/react/blob/a0566250b210499b4c5677f5ac2eedbd71d51a1b/packages/shared/ReactSymbols.js#L31
//
// TODO delete once https://github.com/react/react/issues/32392 is fixed
const REACT_LAZY_TYPE = Symbol.for('react.lazy');

// Workaround for https://github.com/react/react/issues/32392
// The Flight client hands over a lazy wrapper in place of a render element created in a
// Server Component. The wrapper exposes no `.props` or `.ref`, so it must be unwrapped
// before those are read. Children.forEach() unwraps it and passes the element on as-is,
// whereas toArray() also rekeys it (`null` becomes `.0`). Whether Flight defers an element
// depends on the payload, so the same element can arrive wrapped on one render and plain
// on the next, and a changed key remounts its subtree.
function unwrapLazyRenderProp(render) {
  // `$$typeof` is a React internal, absent from the public element types.
  if (render?.$$typeof !== REACT_LAZY_TYPE) {
    return render;
  }
  let unwrapped;
  React.Children.forEach(render, child => {
    unwrapped ??= child;
  });
  // Keep the wrapper unless it unwraps to an element, so an invalid render prop is still
  // reported as one instead of silently falling back to the default element.
  return /*#__PURE__*/React.isValidElement(unwrapped) ? unwrapped : render;
}
function evaluateRenderProp(element, render, props, state) {
  if (render) {
    if (typeof render === 'function') {
      return render(props, state);
    }
    const mergedProps = mergeProps(props, render.props);
    mergedProps.ref = props.ref;
    return /*#__PURE__*/React.cloneElement(render, mergedProps);
  }
  // `element` is always provided when there is no `render` prop.
  return renderTag(element, props);
}
function renderTag(Tag, props) {
  if (Tag === 'button') {
    return /*#__PURE__*/createElement("button", {
      type: "button",
      ...props,
      key: props.key
    });
  }
  if (Tag === 'img') {
    return /*#__PURE__*/createElement("img", {
      alt: "",
      ...props,
      key: props.key
    });
  }
  return /*#__PURE__*/React.createElement(Tag, props);
}

export { unwrapLazyRenderProp, useRenderElement };
//# sourceMappingURL=useRenderElement.dist.js.map
