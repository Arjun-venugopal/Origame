
import ServiceDetailPage from '../service-detail-page';

const webDevService = {
  title: 'High-Performance Web Development',
  subtitle: 'Building the Digital Backbone of Your Business',
  description: 'We engineer robust, scalable, and secure web solutions that power your business. From lightning-fast marketing sites to complex e-commerce platforms, our development team uses cutting-edge technology to deliver exceptional performance and a seamless user experience.',
  image: '/images/Website.avif',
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
      description: 'We begin by defining the project architecture, selecting the right tech stack, and outlining the full scope of work. This phase ensures alignment on requirements, scalability, security, and performance benchmarks before development begins.',
    },
    {
      step: 2,
      title: 'Agile Development Sprints',
      description: 'Using Agile methodology, we work in focused development sprints with regular stand-ups, demos, and feedback loops. This iterative process ensures flexibility, faster delivery, and continuous improvement at every stage.',
    },
    {
      step: 3,
      title: 'Rigorous Quality Assurance',
      description: 'Our QA team conducts end-to-end testing—including functionality, usability, performance, security, and cross-device/browser compatibility—to guarantee a flawless and reliable user experience before launch.',
    },
    {
      step: 4,
      title: 'Seamless Deployment',
      description: 'We manage a smooth, risk-free deployment of your website or application. From server setup and CI/CD pipelines to database migrations and DNS configurations, we ensure everything is production-ready with zero downtime.',
    },
    {
      step: 5,
      title: 'Ongoing Support & Maintenance',
      description: 'After launch, we provide continuous monitoring, updates, bug fixes, and feature enhancements. Our proactive maintenance ensures your digital assets remain secure, up-to-date, and optimized for long-term growth.',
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
        <ServiceDetailPage service={webDevService} />
    );
}
