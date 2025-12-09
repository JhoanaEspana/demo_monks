'use client';

import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Section } from '@/components/shared/Section';
import { Container } from '@/components/shared/Container';
import { ButtonLink } from '@/components/shared/ButtonLink';
import { t } from '@/lib/i18n';

export function Hero() {
  return (
    <Section
      spacing="xl"
      background="gradient"
      ariaLabelledBy="hero-heading"
    >
      <Container size="md" className="text-center">
        <motion.h2
          id="hero-heading"
          className="text-5xl mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t('hero.title')}
        </motion.h2>
        <motion.p
          className="text-xl text-gray-600 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('hero.description')}
        </motion.p>
        <motion.div
          className="flex gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <ButtonLink
            href="/products"
            variant="primary"
            icon={<ArrowRight className="w-5 h-5" aria-hidden="true" />}
            iconPosition="right"
          >
            {t('hero.shopNow')}
          </ButtonLink>
          <ButtonLink
            href="/products"
            variant="outline"
          >
            {t('hero.viewCollections')}
          </ButtonLink>
        </motion.div>
      </Container>
    </Section>
  );
}
