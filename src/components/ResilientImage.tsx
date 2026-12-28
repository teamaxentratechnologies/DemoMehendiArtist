import React, { useState } from 'react';
import { MehendiCrestLogo } from './OrnamentalMotifs';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  scale?: number;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = '50% 50%',
  scale = 1,
  loading = 'lazy',
  fallbackTitle,
  fetchPriority = 'auto',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#1B3B2B] via-[#264E3A] to-[#132A1F] flex flex-col items-center justify-center p-6 text-center text-[#FAF6EE]"
        role="img"
        aria-label={alt}
      >
        <MehendiCrestLogo className="w-9 h-9 text-[#C5A25D] mb-3 opacity-85" />
        <span className="font-serif text-lg tracking-wide text-[#FAF6EE]/90">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
      className={className}
      style={{
        objectPosition,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
      }}
    />
  );
};
