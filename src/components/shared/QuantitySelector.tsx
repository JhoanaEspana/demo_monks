'use client';

import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
}

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  className
}: QuantitySelectorProps) {
  const handleDecrease = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrease = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={cn('flex items-center border rounded-lg', className)}>
      <button
        onClick={handleDecrease}
        className="p-3 hover:bg-gray-100 transition-colors focus-visible-ring disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Disminuir cantidad"
        disabled={value <= min}
        type="button"
      >
        <Minus className="w-4 h-4" aria-hidden="true" />
      </button>
      <span
        className="px-6 min-w-[3rem] text-center"
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </span>
      <button
        onClick={handleIncrease}
        className="p-3 hover:bg-gray-100 transition-colors focus-visible-ring disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Aumentar cantidad"
        disabled={value >= max}
        type="button"
      >
        <Plus className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
