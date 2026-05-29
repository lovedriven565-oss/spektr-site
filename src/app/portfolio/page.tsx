import type { Metadata } from 'next';
import PortfolioPageClient from './PortfolioPageClient';

export const metadata: Metadata = {
    title: 'Портфолио — примеры работ клининговой компании Спектр',
    description: 'Реальные примеры работ Спектр в Минске: офисы, ТЦ, склады, паркинги, послестрой. Фото до и после уборки. 350+ объектов, 150 000 м² в обслуживании.',
    alternates: { canonical: 'https://spectrclean.by/portfolio' },
    openGraph: {
        title: 'Портфолио Спектр — примеры клининга в Минске',
        description: 'Фото работ: офисы, торговые центры, склады, квартиры. Результаты говорят сами за себя.',
        type: 'website',
        locale: 'ru_BY',
    },
};

export default function PortfolioPage() {
    return <PortfolioPageClient />;
}
