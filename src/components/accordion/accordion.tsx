'use client';

import { ComponentPropsWithoutRef, createContext, ElementType, KeyboardEvent, ReactNode, useContext, useState } from 'react';

import { PolymorphicProps } from '../../utils/polymorphic';
import { Icon } from '../icon';

import { accordionStyles, type AccordionVariants } from './accordion.variants';

type AccordionContextValue = {
  isOpen: boolean;
  toggle: () => void;
  styles: ReturnType<typeof accordionStyles>;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion sub-components must be rendered within an <Accordion /> component');
  }
  return context;
}

// --- 1. Главный контейнер Accordion ---
export type AccordionProps = Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> &
  Omit<AccordionVariants, 'isOpen'> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    children: ReactNode;
  };

export const Accordion = ({ children, defaultOpen = false, open: controlledOpen, onOpenChange, variant, className, ...props }: AccordionProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const toggle = () => {
    const nextValue = !isOpen;
    if (!isControlled) {
      setInternalOpen(nextValue);
    }
    onOpenChange?.(nextValue);
  };

  const styles = accordionStyles({ variant, isOpen });

  return (
    <AccordionContext.Provider value={{ isOpen, toggle, styles }}>
      <div data-open={isOpen ? '' : undefined} className={styles.base({ className })} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

// --- 2. Шапка AccordionHeader ---
export type AccordionHeaderProps = ComponentPropsWithoutRef<'div'>;

export const AccordionHeader = ({ children, className, onClick, onKeyDown, ...props }: AccordionHeaderProps) => {
  const { isOpen, toggle, styles } = useAccordion();

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onClick={e => {
        toggle();
        onClick?.(e);
      }}
      onKeyDown={handleKeyDown}
      className={styles.header({ className })}
      {...props}
    >
      {children}
    </div>
  );
};

// --- 3. Стрелка AccordionButton ---
export type AccordionButtonProps = Omit<ComponentPropsWithoutRef<typeof Icon>, 'icon'> & {
  className?: string;
};

export const AccordionButton = ({ className, size = 'sm', ...props }: AccordionButtonProps) => {
  const { styles } = useAccordion();
  return <Icon icon="ChevronDownIcon" size={size} className={styles.icon({ className })} {...props} />;
};

// --- 4. Заголовок AccordionTitle ---
export type AccordionTitleProps = ComponentPropsWithoutRef<'div'>;

export const AccordionTitle = ({ children, className, ...props }: AccordionTitleProps) => {
  const { styles } = useAccordion();
  return (
    <div className={styles.title({ className })} {...props}>
      {children}
    </div>
  );
};

// --- 5. Контент AccordionContent ---
export type AccordionContentProps<TAs extends ElementType = 'div'> = PolymorphicProps<TAs>;

export const AccordionContent = <TAs extends ElementType = 'div'>({ as, children, className, ...props }: AccordionContentProps<TAs>) => {
  const { styles } = useAccordion();
  const Component = (as || 'div') as ElementType;

  return (
    <div className={styles.contentWrapper()}>
      <div className={styles.contentInner()}>
        <Component className={styles.content({ className })} {...props}>
          {children}
        </Component>
      </div>
    </div>
  );
};

Accordion.displayName = 'Accordion';
AccordionHeader.displayName = 'AccordionHeader';
AccordionButton.displayName = 'AccordionButton';
AccordionTitle.displayName = 'AccordionTitle';
AccordionContent.displayName = 'AccordionContent';
