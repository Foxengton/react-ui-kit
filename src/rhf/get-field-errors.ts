import { FieldErrors } from 'react-hook-form';

/** Проверяет, что значение является объектом-записью (не null и не примитивом). */
const isErrorRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

/**
 * Безопасно извлекает список ВСЕХ сообщений об ошибках для конкретного поля формы.
 * Поддерживает вложенные пути (через точки и скобочную индексацию массивов) и режим criteriaMode: "all".
 *
 * @param errors — глобальный объект formState.errors из useForm
 * @param path — строковый путь к полю (например, "title", "explorations.0.actions.0.effects.1.name" или "items[0].title")
 */
export const getFieldErrors = (errors: FieldErrors<Record<string, unknown>> | undefined, path: string): string[] => {
  if (!errors) return [];

  // Нормализуем скобочную индексацию в точечную ("items[0].title" → "items.0.title"),
  // иначе RHF-пути с индексами массивов не расщепляются и узел ошибки не находится
  const segments = path.replace(/\[(\d+)\]/g, '.$1').split('.');

  // Извлекаем вложенный узел ошибки по строковому пути (аналог lodash.get) с проверкой на каждом шаге
  let node: unknown = errors;
  for (const segment of segments) {
    if (!isErrorRecord(node)) return [];
    node = node[segment];
  }

  if (!isErrorRecord(node)) return [];

  // 1. Если включен критерий "all" и Zod вернул несколько ошибок
  const { types, message } = node;
  if (isErrorRecord(types)) {
    return Object.values(types).filter((msg): msg is string => typeof msg === 'string');
  }

  // 2. Фолбек: если прилетело только одно стандартное сообщение
  if (typeof message === 'string') {
    return [message];
  }

  return [];
};
