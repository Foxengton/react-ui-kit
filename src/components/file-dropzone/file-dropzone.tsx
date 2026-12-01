'use client';

import { ChangeEvent, DragEvent, useRef, useState } from 'react';

import { useFieldContext } from '../field/field.context';
import { Icon, IconName } from '../icon';

import { fileDropzoneStyles, type FileDropzoneVariants } from './file-dropzone.variants';

export type FileDropzoneProps = Omit<FileDropzoneVariants, 'dragging' | 'invalid' | 'disabled'> & {
  accept?: string;
  title?: string;
  description?: string;
  icon?: IconName;
  fileName?: string;
  onFileSelect?: (file: File | null) => void;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
};

export function FileDropzone({
  accept,
  title = 'Выберите файл или перетащите его сюда',
  description,
  icon = 'DocumentArrowUpIcon',
  fileName,
  onFileSelect,
  variant: localVariant,
  disabled: localDisabled,
  invalid: localInvalid,
  className,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const ctx = useFieldContext();
  const variant = localVariant ?? ctx?.variant ?? 'dark';
  const disabled = localDisabled ?? ctx?.disabled ?? false;
  const invalid = localInvalid ?? ctx?.invalid ?? false;

  const styles = fileDropzoneStyles({ variant, dragging: isDragging, invalid, disabled });

  const handleFile = (file: File | null) => {
    if (disabled) return;
    onFileSelect?.(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    handleFile(file);
    // Сбрасываем value, чтобы можно было повторно выбрать тот же файл после правки
    e.target.value = '';
  };

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    if (!disabled && !isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    const file = e.dataTransfer.files?.[0] ?? null;
    handleFile(file);
  };

  return (
    <label onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={styles.root({ className })}>
      <Icon icon={icon} className={styles.icon()} />

      <span className={styles.title()}>{fileName || title}</span>

      {description && <span className={styles.description()}>{description}</span>}

      <input ref={inputRef} type="file" accept={accept} disabled={disabled} onChange={handleChange} className="sr-only" />
    </label>
  );
}

FileDropzone.displayName = 'FileDropzone';
