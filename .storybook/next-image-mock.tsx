import React from 'react';

type MockImageProps = Omit<React.ComponentProps<'img'>, 'src'> & {
  src: string | { src: string };
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  unoptimized?: boolean;
};

export default function Image({ src, alt = '', fill, priority, quality, unoptimized, style, ...props }: MockImageProps) {
  const resolvedSrc = typeof src === 'string' ? src : src?.src || '';

  console.log(resolvedSrc);

  return (
    <img src={resolvedSrc} alt={alt} style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%', ...style } : style} {...props} />
  );
}
