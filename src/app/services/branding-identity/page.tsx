
import ServiceDetailPage from '@/app/services/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const brandingService = {
  title: 'Branding & Identity',
  description: 'We craft memorable brand identities that resonate with your audience and stand the test of time, from logo design to complete brand guidelines.',
  image: 'https://img.freepik.com/free-vector/branding-concept-illustration_114360-1282.jpg',
  imageHint: 'branding moodboard',
  features: [
    'Logo Design and Brand Guidelines',
    'Comprehensive Brand Strategy',
    'Marketing Material Design',
    'Packaging and Print Design',
    'Consistent Visual Identity',
    'Brand Voice and Messaging',
  ],
};

export default function BrandingIdentityPage() {
  return (
    <ServiceDetailPage service={brandingService}>
        <OrigameIcon className="w-6 h-6" />
    </ServiceDetailPage>
  );
}
