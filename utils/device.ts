export function hasLimitedGraphicsBudget() {
  const device = navigator as Navigator & { deviceMemory?: number };
  return device.hardwareConcurrency <= 4 || (device.deviceMemory ?? 8) <= 4;
}
