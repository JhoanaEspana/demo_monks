import React from 'react';

// Mock para next/image
const Image = ({ 
  src, 
  alt, 
  fill, 
  width, 
  height, 
  className = '', 
  style = {},
  sizes,
  priority,
  ...props 
}) => {
  const imageStyle = fill
    ? { 
        position: 'absolute', 
        inset: 0, 
        objectFit: 'cover',
        width: '100%',
        height: '100%',
        ...style
      }
    : { 
        width: width || 'auto', 
        height: height || 'auto',
        ...style
      };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={imageStyle}
      loading={priority ? 'eager' : 'lazy'}
      {...props}
    />
  );
};

export default Image;

