import { Input, InputProps } from './input';

export type InputNumberProps = Omit<InputProps, 'type' | 'onChangeValue'> & {
  onChangeValue?: (value?: number) => void;
};

export const InputNumber = ({ onChangeValue, ...props }: InputNumberProps) => {
  const handleChangeValue = (rawValue: string | undefined) => {
    // 1. Если инпут очистили — отдаем undefined (а не 0!)
    if (rawValue == undefined || rawValue.trim() === '') {
      onChangeValue?.(undefined);
      return;
    }

    // 2. Парсим число и защищаемся от NaN
    const parsed = Number(rawValue);
    onChangeValue?.(Number.isNaN(parsed) ? undefined : parsed);
  };

  return <Input type="number" onChangeValue={handleChangeValue} {...props} />;
};
