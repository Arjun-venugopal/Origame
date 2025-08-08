import ServiceDetailPage from '@/app/services/service-detail-page';
import {OrigameIcon} from '@/components/icons';

const uxUiService = {
  title: 'UX/UI Design Excellence',
  subtitle: 'Crafting Digital Experiences That Convert',
  description: 'Transform your digital presence with our award-winning UX/UI design services. We create stunning, user-centric interfaces that not only captivate your audience but drive meaningful engagement and business results. From initial concept to final implementation, we ensure every pixel serves a purpose.',
  image: 'https://img.freepik.com/free-vector/website-designer-concept-illustration_114360-352.jpg',
  imageHint: 'Professional UX/UI designer working on modern interface designs',
  
  features: [
    {
      title: 'Strategic User Research & Analytics',
      description: 'Deep-dive user interviews, behavior analysis, and market research to understand your audience\'s needs and pain points'
    },
    {
      title: 'Interactive Prototyping & Wireframing',
      description: 'High-fidelity prototypes and detailed wireframes that bring your vision to life before development begins'
    },
    {
      title: 'Conversion-Focused UI Design',
      description: 'Visually stunning interfaces designed to guide users seamlessly toward your business objectives'
    },
    {
      title: 'Premium User Experience (UX) Architecture',
      description: 'Information architecture and user journeys optimized for engagement, retention, and satisfaction'
    },
    {
      title: 'Comprehensive Usability Testing',
      description: 'Rigorous testing protocols with real users to validate design decisions and optimize performance'
    },
    {
      title: 'Cross-Platform & Responsive Design',
      description: 'Pixel-perfect designs that work flawlessly across all devices, browsers, and screen sizes'
    },
    {
      title: 'Design System Development',
      description: 'Scalable design systems and component libraries for consistent brand experience'
    },
    {
      title: 'Accessibility & Inclusive Design',
      description: 'WCAG-compliant designs ensuring your product is accessible to users of all abilities'
    }
  ],

  benefits: [
    'Increase user engagement by up to 200%',
    'Reduce bounce rates and improve conversion',
    'Build stronger brand recognition and trust',
    'Streamline development with design systems',
    'Future-proof your digital products'
  ],

  process: [
    {
      step: 1,
      title: 'Discovery & Research',
      description: 'Understanding your users, business goals, and competitive landscape'
    },
    {
      step: 2,
      title: 'Strategy & Planning',
      description: 'Creating user personas, journey maps, and design strategy'
    },
    {
      step: 3,
      title: 'Design & Prototype',
      description: 'Crafting wireframes, mockups, and interactive prototypes'
    },
    {
      step: 4,
      title: 'Test & Refine',
      description: 'User testing, feedback incorporation, and design optimization'
    },
    {
      step: 5,
      title: 'Deliver & Support',
      description: 'Final assets delivery and ongoing design system maintenance'
    }
  ],

  technologies: [
    'Figma', 'Adobe XD', 'Sketch', 'Principle', 'InVision', 'Miro', 'Hotjar', 'Maze'
  ],

  stats: {
    projectsCompleted: '500+',
    clientSatisfaction: '98%',
    averageConversionIncrease: '150%',
    yearsOfExperience: '8+'
  }
};

export default function UxUiDesignPage() {
    return (
        <ServiceDetailPage service={uxUiService}>
            <OrigameIcon className="w-6 h-6 text-primary" />
        </ServiceDetailPage>
    );
}