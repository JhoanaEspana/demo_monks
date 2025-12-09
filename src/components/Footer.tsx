'use client'

import Link from 'next/link'
import { Container } from '@/components/shared/Container'
import { SocialMediaLinks } from '@/components/shared/SocialMediaLinks'
import { t } from '@/lib/i18n'

export function Footer() {
    return (
        <footer
            className='bg-gray-900 text-white py-12 mt-16'
            role='contentinfo'>
            <Container>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
                    <div>
                        <h3 className='text-xl mb-4'>{t('footer.siteName')}</h3>
                        <p className='text-gray-400'>{t('footer.tagline')}</p>
                    </div>
                    <nav aria-label='Enlaces de tienda'>
                        <h4 className='mb-4'>{t('footer.shop')}</h4>
                        <ul className='space-y-2 text-gray-400'>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.newArrivals')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.bestSellers')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.collections')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/products'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.sale')}
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    <nav aria-label='Enlaces de soporte'>
                        <h4 className='mb-4'>{t('footer.support')}</h4>
                        <ul className='space-y-2 text-gray-400'>
                            <li>
                                <Link
                                    href='/contact'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.contactUs')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/shipping'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.shippingInfo')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/returns'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.returns')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href='/faq'
                                    className='hover:text-white transition-colors focus-visible-ring rounded'>
                                    {t('footer.faq')}
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    <div>
                        <h4 className='mb-4'>{t('footer.stayConnected')}</h4>
                        <p className='text-gray-400 mb-4'>
                            {t('footer.newsletterText')}
                        </p>
                        <SocialMediaLinks className='text-white' />
                    </div>
                </div>
                <div className='border-t border-gray-800 pt-8 text-center text-gray-400'>
                    <p>{t('footer.allRightsReserved')}</p>
                </div>
            </Container>
        </footer>
    )
}
