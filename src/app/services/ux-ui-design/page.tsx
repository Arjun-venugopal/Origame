
import ServiceDetailPage from '../service-detail-page';

const uxuiService = {
  title: 'UX/UI Design Excellence',
  subtitle: 'Crafting Digital Experiences That Convert',
  description: 'Transform your digital presence with our award-winning UX/UI design services. We create stunning, user-centric interfaces that not only captivate your audience but drive meaningful engagement and business results. From initial concept to final implementation, we ensure every pixel serves a purpose.',
  image: "/images/UX-UI.avif",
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
      description: 'Understanding your users, business goals, and competitive landscape. Conduct stakeholder interviews, analyze existing products, and gather insights through surveys and market research to establish a strong foundation.',
    },
    {
      step: 2,
      title: 'Strategy & Planning',
      description: 'Creating user personas, journey maps, and design strategy. Define success metrics, prioritize features, and create a roadmap that aligns user needs with business objectives for maximum impact.',
    },
    {
      step: 3,
      title: 'Design & Prototype',
      description: 'Crafting wireframes, mockups, and interactive prototypes. Explore multiple design directions, apply brand guidelines, and ensure accessibility and scalability for a seamless user experience.',
    },
    {
      step: 4,
      title: 'Test & Refine',
      description: 'User testing, feedback incorporation, and design optimization. Conduct usability tests, A/B experiments, and iterate on designs to validate assumptions and enhance product performance.',
    },
    {
      step: 5,
      title: 'Deliver & Support',
      description: 'Final assets delivery and ongoing design system maintenance. Provide detailed documentation, collaborate with developers for smooth handoff, and offer long-term support for product evolution.',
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
    <ServiceDetailPage service={uxuiService} />
  );
}
