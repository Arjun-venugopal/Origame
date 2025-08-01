
import ServiceDetailPage from '@/components/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const brandingService = {
  title: 'Branding & Identity',
  description: 'We craft memorable brand identities that resonate with your audience and stand the test of time, from logo design to complete brand guidelines.',
  image: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=870',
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
