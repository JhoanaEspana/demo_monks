'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface ImageGalleryProps {
  images: string[];
  alt: string;
  className?: string;
}

export function ImageGallery({ images, alt, className }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className={className}>
      <div className="mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-square relative">
        <Image
          src={images[selectedImage]}
          alt={`${alt} - Vista ${selectedImage + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={selectedImage === 0}
        />
      </div>
      <div
        className="grid grid-cols-4 gap-4"
        role="list"
        aria-label="Galería de imágenes del producto"
      >
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={cn(
              'bg-gray-100 rounded-lg overflow-hidden aspect-square border-2 transition-colors relative focus-visible-ring',
              selectedImage === index ? 'border-black' : 'border-transparent'
            )}
            aria-label={`Ver imagen del producto ${index + 1}`}
            aria-pressed={selectedImage === index}
            role="listitem"
            type="button"
          >
            <Image
              src={img}
              alt={`${alt} miniatura ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 25vw, 12.5vw"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
