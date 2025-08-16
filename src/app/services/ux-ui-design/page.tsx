
import { Palette } from 'lucide-react';
import ServiceDetailPage from '../service-detail-page';

const uxUiService = {
  title: 'UX/UI Design Excellence',
  subtitle: 'Crafting Digital Experiences That Convert',
  description: 'Transform your digital presence with our award-winning UX/UI design services. We create stunning, user-centric interfaces that not only captivate your audience but drive meaningful engagement and business results. From initial concept to final implementation, we ensure every pixel serves a purpose.',
  image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1364',
  imageHint: 'ux ui',
  
  features: [
    {
      title: 'Strategic User Research & Analytics',
      description: 'Deep-dive user interviews, behavior analysis, and market research to understand your audience\'s needs and pain points.',
      icon: 'Users'
    },
    {
      title: 'Interactive Prototyping & Wireframing',
      description: 'High-fidelity prototypes and detailed wireframes that bring your vision to life before development begins.',
       icon: 'BotMessageSquare'
    },
    {
      title: 'Conversion-Focused UI Design',
      description: 'Visually stunning interfaces designed to guide users seamlessly toward your business objectives.',
       icon: 'Palette'
    },
    {
      title: 'Premium User Experience (UX) Architecture',
      description: 'Information architecture and user journeys optimized for engagement, retention, and satisfaction.',
      icon: 'BrainCircuit'
    },
  ],

  process: [
    {
      step: 1,
      title: 'Discovery & Research',
      description: 'Understanding your users, business goals, and competitive landscape.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'user research'
    },
    {
      step: 2,
      title: 'Strategy & Planning',
      description: 'Creating user personas, journey maps, and design strategy.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'ux strategy'
    },
    {
      step: 3,
      title: 'Design & Prototype',
      description: 'Crafting wireframes, mockups, and interactive prototypes.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'ui prototype'
    },
    {
      step: 4,
      title: 'Test & Refine',
      description: 'User testing, feedback incorporation, and design optimization.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'usability testing'
    },
    {
      step: 5,
      title: 'Deliver & Support',
      description: 'Final assets delivery and ongoing design system maintenance.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'design handoff'
    }
  ],
  cta: {
      title: 'Ready to Elevate Your Digital Experience?',
      description: 'Let\'s discuss how our UX/UI design expertise can transform your vision into a product that users love.',
      buttonText: 'Let\'s Create Together',
      buttonLink: '/contact',
      backgroundImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1129'
  }
};


export default function UxUiDesignPage() {
    return (
        <ServiceDetailPage service={uxUiService}>
            <Palette />
        </ServiceDetailPage>
    );
}
