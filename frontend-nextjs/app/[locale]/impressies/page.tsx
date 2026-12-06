'use client';

import { useLocale, useTranslations } from 'next-intl';
import HomeFooter from '@/components/sections/HomeFooter';
import HomeNavigation from '@/components/sections/HomeNavigation';
import { PortfolioCaseCard } from '@/components/portfolio/PortfolioCaseCard';

const cards = {
  nl: [
    {
      category: 'Bruiloft',
      title: 'Muziek voor jullie bruiloft',
      summary: 'Een muzikale sfeer die meebeweegt van de eerste ontvangst tot de dansvloer.',
      href: '/nl/diensten/bruiloft-dj',
      image: {
        src: '/images/portfolio/wedding-sfeer.webp',
        alt: 'Illustratief sfeerbeeld van een DJ bij een bruiloft',
        width: 1920,
        height: 1080,
      },
    },
    {
      category: 'Bedrijfsfeest',
      title: 'Een feest voor jullie team',
      summary: 'Muziek en presentatie afgestemd op het soort bedrijfsfeest dat jullie organiseren.',
      href: '/nl/diensten/bedrijfsfeest-dj',
      image: {
        src: '/images/portfolio/bedrijfsfeest-sfeer.webp',
        alt: 'Illustratief sfeerbeeld van een DJ op een bedrijfsfeest',
        width: 1920,
        height: 1080,
      },
    },
    {
      category: 'Privéfeest',
      title: 'Een avond op jullie manier',
      summary: 'Een passende muzikale invulling voor een verjaardag, jubileum of ander feest.',
      href: '/nl/diensten/feest-dj',
      image: {
        src: '/images/portfolio/privefeest-sfeer.webp',
        alt: 'Illustratief sfeerbeeld van een DJ op een privéfeest',
        width: 1920,
        height: 1080,
      },
    },
  ],
  en: [
    {
      category: 'Wedding',
      title: 'Music for your wedding',
      summary: 'A musical atmosphere that follows the day from the welcome to the dance floor.',
      href: '/en/diensten/bruiloft-dj',
      image: {
        src: '/images/portfolio/wedding-sfeer.webp',
        alt: 'Illustrative atmosphere image of a DJ at a wedding',
        width: 1920,
        height: 1080,
      },
    },
    {
      category: 'Corporate event',
      title: 'A celebration for your team',
      summary: 'Music and presentation tailored to the kind of company event you are planning.',
      href: '/en/diensten/bedrijfsfeest-dj',
      image: {
        src: '/images/portfolio/bedrijfsfeest-sfeer.webp',
        alt: 'Illustrative atmosphere image of a DJ at a corporate event',
        width: 1920,
        height: 1080,
      },
    },
    {
      category: 'Private party',
      title: 'An evening your way',
      summary: 'A fitting musical setup for a birthday, anniversary or other celebration.',
      href: '/en/diensten/feest-dj',
      image: {
        src: '/images/portfolio/privefeest-sfeer.webp',
        alt: 'Illustrative atmosphere image of a DJ at a private party',
        width: 1920,
        height: 1080,
      },
    },
  ],
} as const;

export default function ImpressiesPage() {
  const locale = useLocale();
  const t = useTranslations('portfolio');
  const localizedCards = cards[locale as keyof typeof cards];

  return (
    <>
      <HomeNavigation />
      <main className="mr-dj-portfolio" aria-labelledby="portfolio-heading">
        <header className="mr-dj-portfolio__intro">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 id="portfolio-heading">{t('title')}</h1>
          <p className="mr-dj-portfolio__lead">{t('summary')}</p>
          <p className="mr-dj-portfolio__disclosure">{t('imageDisclosure')}</p>
        </header>
        <section className="mr-dj-portfolio__section" aria-labelledby="portfolio-categories">
          <h2 id="portfolio-categories">{t('categoriesTitle')}</h2>
          <ul className="mr-dj-portfolio__grid">
            {localizedCards.map((card) => (
              <li key={card.category}>
                <PortfolioCaseCard {...card} previewLabel={t("previewImage")} closeLabel={t("closePreview")} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <HomeFooter />
    </>
  );
}
