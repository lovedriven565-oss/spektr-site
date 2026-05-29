import type { Metadata } from 'next';
import HowPageClient from './HowPageClient';

export const metadata: Metadata = {
    title: 'Как мы работаем — процесс клининга в Спектр',
    description: 'Прозрачный процесс: аудит объекта за 24 ч, технологическая карта, контроль качества по договору и фото-отчётность. Узнайте, как устроен профессиональный клининг.',
    alternates: { canonical: 'https://spectrclean.by/how' },
    openGraph: {
        title: 'Как мы работаем — Спектр Клининг',
        description: 'От заявки до фото-отчёта: прозрачный процесс профессионального клининга.',
        type: 'website',
        locale: 'ru_BY',
    },
};

export default function HowPage() {
    return <HowPageClient />;
}
