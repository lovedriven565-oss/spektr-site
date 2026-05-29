import type { Metadata } from 'next';
import DocumentsPageClient from './DocumentsPageClient';

export const metadata: Metadata = {
    title: 'Документы для бизнеса — договоры, реквизиты, гарантии | Спектр',
    description: 'Документы Спектр для закупочных процедур: реквизиты, типовой договор с гарантией, технологические карты, политика контроля качества. Скачайте для тендера.',
    alternates: { canonical: 'https://spectrclean.by/documents' },
    openGraph: {
        title: 'Документы для закупки клининга — Спектр',
        description: 'Реквизиты, договор с гарантией, техкарты — все для вашего тендера.',
        type: 'website',
        locale: 'ru_BY',
    },
};

export default function DocumentsPage() {
    return <DocumentsPageClient />;
}
