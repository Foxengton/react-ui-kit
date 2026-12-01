import { createContext, useContext } from 'react';

import { fieldsetStyles } from './field.variants';

type FieldContextValue = {
  styles: ReturnType<typeof fieldsetStyles>;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  variant?: 'default' | 'dark';
};

export const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldContext() {
  return useContext(FieldContext);
}
