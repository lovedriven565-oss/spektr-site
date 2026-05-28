import { locations } from '@/content/locations';
import { generateLocalBusinessSchema } from '@/lib/seo';
import CityHubPageClient from './CityHubPageClient';

export async function generateStaticParams() {
  return locations.filter((l) => l.type === 'city').map((location) => ({ city: location.slug }));
}

export async function generateMetadata({ params }: { params: { city: string } }) {
  const location = locations.find((l) => l.slug === params.city && l.type === 'city');
  if (!location) {
    return { title: 'Регион не найден' };
  }
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `https://spectrclean.by/${location.slug}`,
    },
  };
}

const CityHubPage = ({ params }: { params: { city: string } }) => {
    return <CityHubPageClient params={params} />;
};

export default CityHubPage;
