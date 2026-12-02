declare module '*.css';
declare module '*.png' {
  const value: string;
  export default value;
}
declare module '*.svg' {
  const value: string;
  export default value;
}

interface Window {
  /** Полифилл Node-глобали `process` для Storybook/Vite (см. `.storybook/preview.tsx`). */
  process?: { env: Record<string, string | undefined> };
}
