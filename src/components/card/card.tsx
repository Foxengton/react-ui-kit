import Image from 'next/image';
import { ComponentPropsWithoutRef, ReactNode } from 'react';

import { cardStyles, CardVariants } from './card.variants';

export interface CardProps extends ComponentPropsWithoutRef<'section'>, CardVariants {
  children: ReactNode;
}

/**
 * Root-контейнер карточки.
 * Наследует все стандартные пропсы \<section>, включая onClick, id, style.
 */
export const Card = ({ children, className, variant = 'default', intent, interactive, onClick, ...props }: CardProps) => {
  const isInteractive = interactive ?? Boolean(onClick);
  const styles = cardStyles({ variant, intent, interactive: isInteractive });

  return (
    <section onClick={onClick} className={styles.base({ className })} {...props}>
      {children}
    </section>
  );
};

/**
 * Компонент изображения карточки.
 * Решает проблему жестких отступов: автоматически компенсирует внутренний p-2 родителя,
 * прижимаясь в край (Edge-to-Edge), если отрендерен сверху.
 */
type CardImageBaseProps = {
  wrapperClassName?: string;
  imageClassName?: string;
};

type CardImageAsNext = CardImageBaseProps & {
  as?: 'next';
} & Omit<ComponentPropsWithoutRef<typeof Image>, 'className'>;

type CardImageAsNative = CardImageBaseProps & {
  as: 'img';
} & Omit<ComponentPropsWithoutRef<'img'>, 'className'>;

export type CardImageProps = CardImageAsNext | CardImageAsNative;

export const CardImage = ({ as = 'next', wrapperClassName, imageClassName, alt = '', ...props }: CardImageProps) => {
  const styles = cardStyles();

  return (
    <div className={styles.imageWrapper({ className: wrapperClassName })}>
      {as === 'img' ? (
        <img alt={alt} className={styles.image({ className: imageClassName })} {...(props as CardImageAsNative)} />
      ) : (
        <Image
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image({ className: imageClassName })}
          {...(props as CardImageAsNext)}
          alt={alt}
        />
      )}
    </div>
  );
};

/**
 * Контейнер для основного текстового контента
 */
export const CardBody = ({ className, children, ...props }: ComponentPropsWithoutRef<'div'>) => {
  const styles = cardStyles();
  return (
    <div className={styles.body({ className })} {...props}>
      {children}
    </div>
  );
};

/**
 * Строка данных / Параграф карточки.
 * Типизирован строго без any, поддерживает кастомные JSX в значении (метки, иконки, валюты).
 */
export interface CardParagraphProps extends Omit<ComponentPropsWithoutRef<'p'>, 'title'> {
  label: ReactNode;
  children: ReactNode;
}

export const CardParagraph = ({ label, children, className, ...props }: CardParagraphProps) => {
  const styles = cardStyles();
  return (
    <p className={styles.paragraph({ className })} {...props}>
      <span className={styles.paragraphLabel()}>{label}:</span> {children}
    </p>
  );
};

/**
 * Подвал карточки для кнопок действий (Actions)
 */
export const CardFooter = ({ className, children, ...props }: ComponentPropsWithoutRef<'div'>) => {
  const styles = cardStyles();
  return (
    <div className={styles.footer({ className })} {...props}>
      {children}
    </div>
  );
};
