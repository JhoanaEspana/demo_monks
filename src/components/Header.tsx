'use client'

import { Nav } from './Nav'

export function Header() {
    return (
        <header className='border-b sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'>
            <div className='container mx-auto px-4 py-4'>
                <Nav />
            </div>
        </header>
    )
}
