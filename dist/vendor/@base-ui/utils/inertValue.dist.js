import { isReactVersionAtLeast } from './reactVersion.dist.js';

function inertValue(value) {
  if (isReactVersionAtLeast(19)) {
    return value;
  }
  // compatibility with React < 19
  return value ? 'true' : undefined;
}

export { inertValue };
//# sourceMappingURL=inertValue.dist.js.map
