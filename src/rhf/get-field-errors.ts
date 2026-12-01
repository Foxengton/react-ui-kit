import { FieldErrors } from 'react-hook-form';

/**
 * Безопасно извлекает список ВСЕХ сообщений об ошибках для конкретного поля формы.
 * Поддерживает вложенные пути (через точки) и режим criteriaMode: "all".
 *
 * @param errors — глобальный объект formState.errors из useForm
 * @param path — строковый путь к полю (например, "title" или "explorations.0.actions.0.effects.1.name")
 */
export const getFieldErrors = (errors: FieldErrors<any> | undefined, path: string): string[] => {
  if (!errors) return [];

  // Извлекаем вложенный объект ошибки по строковому пути (аналог lodash.get)
  const error = path.split('.').reduce((obj, key) => obj?.[key], errors as any);

  if (!error) return [];

  // 1. Если включен критерий "all" и Zod вернул несколько ошибок
  if (error.types) {
    return Object.values(error.types).filter((msg): msg is string => typeof msg === 'string');
  }

  // 2. Фолбек: если прилетело только одно стандартное сообщение
  if (error.message) {
    return [error.message];
  }

  return [];
};
