'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'

export function Footer() {
    return (
        <footer
            className='bg-gray-900 text-white py-12 mt-16'
            role='contentinfo'>
            <div className='container mx-auto px-4'>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
                    <div>
                        <h3 className='text-xl mb-4'>StyleHub</h3>
                        <p className='text-gray-400'>
                            Tu destino para productos premium y estilo
                            excepcional.
                        </p>
                    </div>
                    <nav aria-label='Enlaces de tienda'>
                        <h4 className='mb-4'>Tienda</h4>
                        <ul className='space-y-2 text-gray-400'>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Novedades
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Más Vendidos
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Colecciones
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Ofertas
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    <nav aria-label='Enlaces de soporte'>
                        <h4 className='mb-4'>Soporte</h4>
                        <ul className='space-y-2 text-gray-400'>
                            <li>
                                <Link
                                    href='/contact'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Contáctanos
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/shipping'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Información de Envío
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/returns'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Devoluciones
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/faq'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    Preguntas Frecuentes
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    <div>
                        <h4 className='mb-4'>Mantente Conectado</h4>
                        <p className='text-gray-400 mb-4'>
                            Suscríbete a nuestro boletín para ofertas
                            exclusivas.
                        </p>
                        <div
                            className='flex gap-4'
                            role='list'
                            aria-label='Enlaces de redes sociales'>
                            <a
                                href='#'
                                className='hover:text-gray-300 transition-colors focus-visible-ring rounded'
                                aria-label='Facebook'>
                                <Facebook
                                    className='w-5 h-5'
                                    aria-hidden='true'
                                />
                            </a>
                            <a
                                href='#'
                                className='hover:text-gray-300 transition-colors focus-visible-ring rounded'
                                aria-label='Instagram'>
                                <Instagram
                                    className='w-5 h-5'
                                    aria-hidden='true'
                                />
                            </a>
                            <a
                                href='#'
                                className='hover:text-gray-300 transition-colors focus-visible-ring rounded'
                                aria-label='Twitter'>
                                <Twitter
                                    className='w-5 h-5'
                                    aria-hidden='true'
                                />
                            </a>
                            <a
                                href='#'
                                className='hover:text-gray-300 transition-colors focus-visible-ring rounded'
                                aria-label='Correo electrónico'>
                                <Mail className='w-5 h-5' aria-hidden='true' />
                            </a>
                        </div>
                    </div>
                </div>
                <div className='border-t border-gray-800 pt-8 text-center text-gray-400'>
                    <p>
                        &copy; {new Date().getFullYear()} StyleHub. Todos los
                        derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    )
}
