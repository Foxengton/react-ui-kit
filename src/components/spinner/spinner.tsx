import { Text } from '../text';

import './cat-spinner.css';
import { loadingOverlayStyles, spinnerStyles, type LoadingOverlayVariants, type SpinnerVariants } from './spinner.variants';

export type SpinnerVariant = 'fox' | 'cat' | 'ring';

export type SpinnerProps = SpinnerVariants & {
  variant?: SpinnerVariant;
  label?: string;
  className?: string;
};

const SPINNER_LABEL = 'Загрузка...';

export function Spinner({ variant = 'cat', size = 'md', label = SPINNER_LABEL, className }: SpinnerProps) {
  const styles = spinnerStyles({ size });

  return (
    <div role="status" aria-label={label} className={styles.base({ className })}>
      {variant === 'cat' && (
        <div className={styles.cat()}>
          <div className="cat-spinner__body" />
          <div className="cat-spinner__body" />
          <div className="cat-spinner__tail" />
          <div className="cat-spinner__head" />
        </div>
      )}

      {variant === 'ring' && <span className={styles.ring()} />}
    </div>
  );
}

export type LoadingOverlayProps = LoadingOverlayVariants & {
  message?: string;
  variant?: SpinnerVariant;
  spinnerSize?: SpinnerVariants['size'];
  className?: string;
};

export function LoadingOverlay({ mode = 'fullscreen', message = SPINNER_LABEL, variant = 'cat', spinnerSize, className }: LoadingOverlayProps) {
  const resolvedSize = spinnerSize ?? (mode === 'fullscreen' ? 'xl' : 'lg');

  return (
    <div className={loadingOverlayStyles({ mode, className })}>
      <Spinner variant={variant} size={resolvedSize} label={message} />
      {message && (
        <Text variant={mode === 'fullscreen' ? 'h2' : 'h4'} intent="muted" align="center">
          {message}
        </Text>
      )}
    </div>
  );
}
