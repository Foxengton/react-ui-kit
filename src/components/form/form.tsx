'use client';

import { ComponentPropsWithoutRef, createContext, useContext, useMemo } from 'react';

export interface FormContextValue {
  disabled?: boolean;
  variant?: 'default' | 'dark';
}

export const FormContext = createContext<FormContextValue | null>(null);

export const useFormContext = () => useContext(FormContext);

export interface FormProps extends ComponentPropsWithoutRef<'form'> {
  disabled?: boolean;
  variant?: 'default' | 'dark';
}

export const Form = ({ children, disabled = false, variant = 'default', ...props }: FormProps) => {
  const contextValue = useMemo(() => ({ disabled, variant }), [disabled, variant]);

  return (
    <FormContext.Provider value={contextValue}>
      <form {...props}>
        <fieldset disabled={disabled} className="contents">
          {children}
        </fieldset>
      </form>
    </FormContext.Provider>
  );
};

Form.displayName = 'Form';
