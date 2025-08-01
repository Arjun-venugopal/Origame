
import ServiceDetailPage from '@/components/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const uxUiService = {
  title: 'UX/UI Design',
  description: 'We create intuitive and visually appealing user interfaces that provide meaningful and relevant experiences to users, ensuring high engagement and satisfaction.',
  image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=870',
  imageHint: 'design laptop',
  features: [
    'User-centric research and analysis',
    'Wireframing and Prototyping',
    'Intuitive User Interface (UI) Design',
    'Engaging User Experience (UX) Design',
    'Usability Testing and Feedback',
    'Cross-platform compatibility',
  ],
};

export default function UxUiDesignPage() {
    return (
        <ServiceDetailPage service={uxUiService}>
            <OrigameIcon className="w-6 h-6" />
        </ServiceDetailPage>
    );
}
