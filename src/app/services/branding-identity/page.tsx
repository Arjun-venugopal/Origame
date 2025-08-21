
import ServiceDetailPage from '../service-detail-page';

const brandingService = {
  title: 'Branding & Identity',
  subtitle: 'Crafting Brands That Tell a Story',
  description: 'Your brand is more than a logo—it’s an experience. We specialize in creating powerful, cohesive brand identities that resonate with your audience and build lasting loyalty. From a memorable name to a complete visual system, we define the essence of your brand and bring it to life.',
  image: "/images/branding-identity.avif",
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
      description: 'We dive deep into your world—understanding your vision, mission, audience, competitors, and market trends. This phase helps us uncover insights and opportunities that shape the foundation of your brand.',
    },
    {
      step: 2,
      title: 'Strategy & Naming',
      description: 'We define the strategic direction of your brand—its positioning, purpose, and personality. Alongside, we brainstorm and refine naming options to create a name that is memorable, relevant, and aligned with your identity.',
    },
    {
      step: 3,
      title: 'Visual Identity Creation',
      description: 'We bring your brand to life visually—designing a distinctive logo, establishing a color palette, choosing typography, and developing a cohesive visual system that resonates with your audience across all touchpoints.',
    },
    {
      step: 4,
      title: 'Messaging & Storytelling',
      description: 'We craft your unique voice and narrative—developing a compelling tagline, messaging pillars, and storytelling framework that captures your essence and emotionally connects with your audience.',
    },
    {
      step: 5,
      title: 'Guideline & Asset Delivery',
      description: 'We compile everything into a clear, actionable brand book. You’ll receive logo files, templates, design assets, and usage guidelines to ensure consistency and scalability of your brand across platforms.',
    },
    {
      step: 6,
      title: 'Launch & Activation',
      description: 'We help you roll out your brand seamlessly—whether through digital platforms, marketing campaigns, or product packaging—ensuring your new identity makes a strong and lasting first impression.',
    },
    {
      step: 7,
      title: 'Ongoing Support',
      description: 'A brand evolves with time. We offer continuous support, consulting, and updates to ensure your brand stays relevant, adaptive, and aligned with your long-term goals.',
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
        <ServiceDetailPage service={brandingService} />
    );
}
