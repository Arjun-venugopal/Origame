
import ServiceDetailPage from '@/app/services/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const webDevService = {
  title: 'Web Development',
  description: 'We build high-performance, scalable, and secure web applications tailored to your business needs, using the latest technologies and best practices.',
  image: 'https://img.freepik.com/free-vector/web-development-concept-with-programmer-ar_107791-17049.jpg',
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
