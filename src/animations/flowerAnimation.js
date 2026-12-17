
export const easeOutCubic = (t) =>
  1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3)

export const easeInOutCubic = (t) => {
  t = Math.max(0, Math.min(1, t))

  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export const getFlowerProgress = (time, delay = 0, duration = 1) => {
  const progress = (time - delay) / duration

  return easeOutCubic(progress)
}
