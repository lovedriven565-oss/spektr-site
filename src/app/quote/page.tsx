import type { Metadata } from 'next';
import QuotePageClient from './QuotePageClient';

export const metadata: Metadata = {
    title: 'Запросить расчёт стоимости клининга — Спектр',
    description: 'Запросите бесплатный расчёт стоимости клининга в Минске. Аудит объекта за 24 ч, коммерческое предложение — бесплатно. Звоните: +375 29 186-98-88.',
    alternates: { canonical: 'https://spectrclean.by/quote' },
    openGraph: {
        title: 'Запросить расчёт клининга — Спектр',
        description: 'Бесплатный аудит объекта за 24 часа и точный расчёт стоимости.',
        type: 'website',
        locale: 'ru_BY',
    },
};

export default function QuotePage() {
    return <QuotePageClient />;
}
