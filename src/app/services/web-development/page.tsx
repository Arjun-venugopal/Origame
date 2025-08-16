
import { Code } from 'lucide-react';
import ServiceDetailPage from '../service-detail-page';

const webDevService = {
  title: 'High-Performance Web Development',
  subtitle: 'Building the Digital Backbone of Your Business',
  description: 'We engineer robust, scalable, and secure web solutions that power your business. From lightning-fast marketing sites to complex e-commerce platforms, our development team uses cutting-edge technology to deliver exceptional performance and a seamless user experience.',
  image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1170',
  imageHint: 'web development code',
  
  features: [
    {
      title: 'Custom Web Applications',
      description: 'Bespoke web apps tailored to your specific business processes and needs.',
      icon: 'Code'
    },
    {
      title: 'Blazing-Fast Performance',
      description: 'Optimized for speed and responsiveness to keep your users engaged.',
       icon: 'Zap'
    },
    {
      title: 'Rock-Solid Security',
      description: 'Implementing the latest security standards to protect your data and users.',
       icon: 'ShieldCheck'
    },
    {
      title: 'E-commerce & CMS Solutions',
      description: 'Powerful e-commerce platforms and easy-to-manage content systems.',
      icon: 'ShoppingCart'
    },
  ],

  process: [
    {
      step: 1,
      title: 'Technical Discovery',
      description: 'Defining the project architecture, tech stack, and scope.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'technical discovery'
    },
    {
      step: 2,
      title: 'Agile Development Sprints',
      description: 'Iterative development cycles with regular demos and feedback sessions.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'agile development'
    },
    {
      step: 3,
      title: 'Rigorous Quality Assurance',
      description: 'Comprehensive testing across devices and browsers to ensure perfection.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'quality assurance'
    },
    {
      step: 4,
      title: 'Seamless Deployment',
      description: 'A smooth and carefully planned launch of your website or application.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'website deployment'
    },
    {
      step: 5,
      title: 'Ongoing Support & Maintenance',
      description: 'Reliable support and updates to keep your digital assets running smoothly.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'server maintenance'
    }
  ],
  cta: {
    title: 'Have a Project in Mind?',
    description: "Let's discuss your requirements and how our development expertise can bring your vision to life.",
    buttonText: 'Get a Quote',
    buttonLink: '/contact',
    backgroundImage: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1129'
  }
};


export default function WebDevelopmentPage() {
    return (
        <ServiceDetailPage service={webDevService}>
            <Code />
        </ServiceDetailPage>
    );
}
