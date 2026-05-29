import type { Metadata } from 'next';
import PrivacyPageClient from './PrivacyPageClient';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности — Спектр Клининг',
  description: 'Политика конфиденциальности Спектр Клининг. Обработка персональных данных в соответствии с законодательством Республики Беларусь.',
  alternates: { canonical: 'https://spectrclean.by/privacy' },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
