
import { Gem } from 'lucide-react';
import ServiceDetailPage from '../service-detail-page';

const brandingService = {
  title: 'Branding & Identity',
  subtitle: 'Crafting Brands That Tell a Story',
  description: 'Your brand is more than a logo—it’s an experience. We specialize in creating powerful, cohesive brand identities that resonate with your audience and build lasting loyalty. From a memorable name to a complete visual system, we define the essence of your brand and bring it to life.',
  image: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=1129',
  imageHint: 'branding design',

  features: [
    {
      title: 'Brand Strategy & Positioning',
      description: 'In-depth market analysis to define your unique value proposition and brand essence.',
      icon: 'Megaphone'
    },
    {
      title: 'Logo & Visual Identity Design',
      description: 'Creating a timeless logo and a comprehensive visual system that stands out.',
      icon: 'Gem'
    },
    {
      title: 'Brand Voice & Messaging',
      description: 'Developing a consistent tone and compelling narrative that connects with your customers.',
      icon: 'WholeWord'
    },
    {
      title: 'Complete Brand Guidelines',
      description: 'A detailed brand book to ensure consistency across all marketing channels.',
      icon: 'PencilRuler'
    },
  ],

  process: [
    {
      step: 1,
      title: 'Immersion & Discovery',
      description: 'We dive deep into your world—your vision, market, and audience.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'discovery research'
    },
    {
      step: 2,
      title: 'Strategy & Naming',
      description: 'Defining the core strategy and crafting the perfect name for your brand.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'strategy meeting'
    },
    {
      step: 3,
      title: 'Visual Identity Creation',
      description: 'Designing the logo, color palette, typography, and overall visual language.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'design process'
    },
    {
      step: 4,
      title: 'Messaging & Storytelling',
      description: 'Crafting the brand voice, tagline, and core messaging pillars.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'brand storytelling'
    },
    {
      step: 5,
      title: 'Guideline & Asset Delivery',
      description: 'Delivering a comprehensive brand book and all necessary assets.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'brand guidelines'
    }
  ],
  cta: {
      title: 'Ready to Define Your Legacy?',
      description: "Let's collaborate to build a brand that not only looks good but feels right and performs even better.",
      buttonText: 'Start Your Brand Journey',
      buttonLink: '/contact',
      backgroundImage: 'https://images.unsplash.com/photo-1646038572822-432f8ccf2522?q=80&w=687'
  }
};


export default function BrandingIdentityPage() {
    return (
        <ServiceDetailPage service={brandingService}>
            <Gem />
        </ServiceDetailPage>
    );
}
