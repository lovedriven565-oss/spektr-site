'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { ServiceLanding } from '@/content/serviceLandings';

// Import all possible components
import ServiceHero from '@/components/service-landing/ServiceHero';
import ServiceBenefits from '@/components/service-landing/ServiceBenefits';
import ServiceIncludes from '@/components/service-landing/ServiceIncludes';
import PriceFactors from '@/components/service-landing/PriceFactors';
import ServicePricingTable from '@/components/service-landing/ServicePricingTable';
import CostCalculator from '@/components/CostCalculator';
import ServiceCases from '@/components/service-landing/ServiceCases';
import ServiceBeforeAfter from '@/components/service-landing/ServiceBeforeAfter';
import ServiceGallery from '@/components/service-landing/ServiceGallery';
import ServiceFAQ from '@/components/service-landing/ServiceFAQ';
import ReviewsSection from '@/components/ReviewsSection';
import ServiceCrossLinks from '@/components/service-landing/ServiceCrossLinks';
import ServiceCTA from '@/components/service-landing/ServiceCTA';
import { locations } from '@/content/locations';


const defaultLocation = locations.find(l => l.slug === 'minsk')!;

const componentMap: { [key: string]: React.ComponentType<any> } = {
  ServiceHero,
  ServiceBenefits,
  ServiceIncludes,
  PriceFactors,
  ServicePricingTable,
  CostCalculator,
  ServiceCases,
  ServiceBeforeAfter,
  ServiceGallery,
  ServiceFAQ,
  ReviewsSection,
  ServiceCrossLinks,
  ServiceCTA,
};

interface ContentBlockMapperProps {
  service: ServiceLanding;
}

const serviceSlugToPricingId: Record<string, string> = {
    'uborka-ofisov-na-kontrakte': 'contract',
    'generalnaya-uborka': 'general',
    'uborka-posle-stroitelstva': 'post-construction',
    'myte-okon-i-vitrin': 'windows',
    'mehanizirovannaya-uborka-polov': 'floors',
    'uborka-parkingov': 'industrial',
    'uborka-skladov': 'warehouse',
    'moyka-magazinov': 'shops',
    'chistka-basseinov': 'pool',
    'klining-pischevogo-proizvodstva': 'food',
    'himchistka-mebeli-i-kovrov': 'furniture',
    'promyshlennyj-klining': 'industrial',
    'vysotnyj-klining': 'windows',
  }

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function ContentBlockMapper({ service }: ContentBlockMapperProps) {
  if (!service.contentBlocks) {
    return null;
  }

  const defaultServiceId = serviceSlugToPricingId[service.slug];

  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {service.contentBlocks.map((block, index) => {
        const Component = componentMap[block.type];
        if (!Component) {
          return <div key={index}>Unknown block type: {block.type}</div>;
        }

        const props = {
            service: service,
            location: defaultLocation,
            ...(block.type === 'ReviewsSection' && { locationSlug: defaultLocation.slug, serviceSlug: service.slug, locationName: defaultLocation.name_prepositional }),
            ...(block.type === 'ServiceCrossLinks' && { currentServiceSlug: service.slug }),
            ...(block.type === 'CostCalculator' && { defaultServiceId: defaultServiceId || service.slug }),
            ...block.props,
        };
        
        const colSpan = block.layout?.colSpan || 1;
        const rowSpan = block.layout?.rowSpan || 1;
        const order = block.layout?.order || index;

        return (
          <motion.div
            key={index}
            className={`
              rounded-3xl border border-white/10 bg-white/50 p-6 shadow-lg shadow-black/5
              backdrop-blur-xl
              lg:col-span-${colSpan}
              lg:row-span-${rowSpan}
            `}
            style={{ order }}
            variants={itemVariants}
          >
            <Component {...props} />
          </motion.div>
        );
      })}
    </motion.div>
  );
}
