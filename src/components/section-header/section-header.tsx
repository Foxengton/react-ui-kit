import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from 'tailwind-variants';

import { Flex, type FlexVariants } from '../flex';
import { Text, type TextVariants } from '../text';

export interface SectionHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Текст заголовка или кастомный JSX */
  title: ReactNode;
  /** Опциональный подзаголовок или описание */
  subtitle?: ReactNode;
  /** Кнопки действий, фильтры, переключатели (справа) */
  actions?: ReactNode;
  /** Опциональный аватар, иконка или бейдж слева от заголовка */
  avatar?: ReactNode;
  /** Вариант типографики, если title передан строкой */
  titleVariant?: TextVariants['variant'];
  /** Добавить тонкую разделительную линию снизу */
  divider?: boolean;
  align?: FlexVariants['align'];
}

export const SectionHeader = ({
  title,
  subtitle,
  actions,
  avatar,
  titleVariant = 'h3',
  divider = false,
  align = 'start-between',
  className,
  ...props
}: SectionHeaderProps) => {
  const isPrimitiveTitle = typeof title === 'string' || typeof title === 'number';
  const isPrimitiveSubtitle = typeof subtitle === 'string' || typeof subtitle === 'number';

  return (
    <Flex align={align} wrap fullWidth className={cn(divider && 'border-theme-base border-b pb-3', className)} {...props}>
      <Flex align="center-start" className="min-w-0 flex-1">
        {avatar && <div className="shrink-0">{avatar}</div>}

        <Flex direction="col" className="min-w-0 flex-1">
          {isPrimitiveTitle ? (
            <Text variant={titleVariant} truncate>
              {title}
            </Text>
          ) : (
            title
          )}

          {subtitle &&
            (isPrimitiveSubtitle ? (
              <Text variant="caption" intent="muted">
                {subtitle}
              </Text>
            ) : (
              subtitle
            ))}
        </Flex>
      </Flex>

      {actions && (
        <Flex wrap align="center-start" className="shrink-0">
          {actions}
        </Flex>
      )}
    </Flex>
  );
};

SectionHeader.displayName = 'SectionHeader';
