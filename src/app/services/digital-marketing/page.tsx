
import ServiceDetailPage from '@/app/services/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const marketingService = {
  title: 'Digital Marketing',
  description: 'Our digital marketing services are designed to increase your online visibility, drive traffic, and convert leads into loyal customers.',
  image: 'https://img.freepik.com/free-vector/marketing-concept-illustration_114360-394.jpg',
  imageHint: 'marketing chart',
  features: [
    'Search Engine Optimization (SEO)',
    'Pay-Per-Click (PPC) Advertising',
    'Social Media Management',
    'Content Marketing and Strategy',
    'Email Marketing Campaigns',
    'Analytics and Performance Tracking',
  ],
};

export default function DigitalMarketingPage() {
  return (
    <ServiceDetailPage service={marketingService}>
        <OrigameIcon className="w-6 h-6" />
    </ServiceDetailPage>
    );
}
