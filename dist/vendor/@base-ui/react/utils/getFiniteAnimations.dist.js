function isFiniteAnimation(animation) {
  const timing = animation.effect?.getTiming();
  return timing?.duration !== Infinity && timing?.iterations !== Infinity;
}

export { isFiniteAnimation };
//# sourceMappingURL=getFiniteAnimations.dist.js.map
