/**
 * Единая шкала высот для всех строчных контролов (@foxengton/ui-kit).
 * Изменение значений здесь автоматически синхронизирует Button, IconButton, Input, Listbox, Combobox и Counter.
 */
export const controlHeightMap = {
  sm: 'h-7', // 28px — таблицы, компактные фильтры
  md: 'h-8', // 32px — базовый размер по умолчанию
  lg: 'h-9', // 36px — крупные формы
  xl: 'h-10', // 40px — акцентные CTA-кнопки
} as const;

/** Для контролов, которые могут расти по высоте при переносе тегов (например, Listbox multiple) */
export const controlMinHeightMap = {
  sm: 'min-h-7',
  md: 'min-h-8',
  lg: 'min-h-9',
  xl: 'min-h-10',
} as const;

/** Квадратные пропорции для кнопок-иконок (IconButton / Button isIconOnly) */
export const controlSquareMap = {
  sm: 'size-7',
  md: 'size-8',
  lg: 'size-9',
  xl: 'size-10',
} as const;

export type ControlSize = keyof typeof controlHeightMap;
