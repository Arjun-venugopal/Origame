
import ServiceDetailPage from '@/components/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const webDevService = {
  title: 'Web Development',
  description: 'We build high-performance, scalable, and secure web applications tailored to your business needs, using the latest technologies and best practices.',
  image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=870',
  imageHint: 'coding screen',
  features: [
    'Custom Website and Web App Development',
    'E-commerce Solutions',
    'Content Management Systems (CMS)',
    'Responsive and Mobile-First Design',
    'Performance Optimization',
    'Ongoing Maintenance and Support',
  ],
};

export default function WebDevelopmentPage() {
  return (
    <ServiceDetailPage service={webDevService}>
        <OrigameIcon className="w-6 h-6" />
    </ServiceDetailPage>
  );
}
