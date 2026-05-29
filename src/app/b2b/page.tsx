import type { Metadata } from 'next';
import B2BPageClient from './B2BPageClient';

export const metadata: Metadata = {
    title: 'Клининг для бизнеса в Минске — уборка по договору с гарантией | Спектр',
    description: 'Контрактный клининг для офисов, ТЦ, складов и производств Беларуси. Договор, фото-отчёты, чек-листы, материальная ответственность. Аудит объекта за 24 ч.',
    alternates: { canonical: 'https://spectrclean.by/b2b' },
    openGraph: {
        title: 'Клининг для бизнеса в Минске — Спектр',
        description: 'Контрактный клининг по договору для коммерческой недвижимости Беларуси.',
        type: 'website',
        locale: 'ru_BY',
    },
};

export default function B2BPage() {
    return <B2BPageClient />;
}
