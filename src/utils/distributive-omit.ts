/**
 * Распределительный `Omit` — применяет `Omit` к каждому члену union-типа по отдельности.
 * Нативный `Omit` схлопывает union в единый объект, из-за чего теряются специфичные для отдельных членов пропсы (например, `ref`).
 */
export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
