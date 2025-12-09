'use client'

import { Star } from 'lucide-react'

interface RatingProps {
    rating: number
    reviews: number
    size?: 'sm' | 'md' | 'lg'
    className?: string
}

export function Rating({
    rating,
    reviews,
    size = 'md',
    className = '',
}: RatingProps) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6',
    }

    return (
        <div
            className={`flex items-center gap-2 ${className}`}
            role='img'
            aria-label={`Calificación: ${rating} de 5 estrellas`}>
            <div className='flex items-center' aria-hidden='true'>
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`${sizeClasses[size]} ${
                            i < rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                        }`}
                    />
                ))}
            </div>
            <span className='text-gray-600'>
                {rating}.0 ({reviews} {reviews === 1 ? 'reseña' : 'reseñas'})
            </span>
        </div>
    )
}
