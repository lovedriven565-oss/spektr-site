import type { Metadata } from 'next';
import TermsPageClient from './TermsPageClient';

export const metadata: Metadata = {
  title: 'Пользовательское соглашение — Спектр Клининг',
  description: 'Условия использования сайта spectrclean.by. Правила и ограничения при работе с ресурсом.',
  alternates: { canonical: 'https://spectrclean.by/terms' },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return <TermsPageClient />;
}
