// Small class-name helper used across the UI layer.
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
