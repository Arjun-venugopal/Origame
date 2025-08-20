
import ServiceDetailPage from '../service-detail-page';

const marketingService = {
  title: 'Digital Marketing that Drives Growth',
  subtitle: 'Connecting Your Brand with the Right Audience',
  description: 'Amplify your reach and accelerate growth with our data-driven digital marketing strategies. We combine creativity and analytics to deliver campaigns that not only engage but also convert. From SEO to social media, we are your partners in navigating the digital landscape.',
  image: '/images/digital.avif',
  imageHint: 'digital marketing',

  features: [
    {
      title: 'Search Engine Optimization (SEO)',
      description: 'Climb the rankings and attract organic traffic with our comprehensive SEO services.',
      icon: 'BarChart'
    },
    {
      title: 'Pay-Per-Click (PPC) Campaigns',
      description: 'Get immediate visibility and targeted leads with expertly managed PPC advertising.',
      icon: 'Target'
    },
    {
      title: 'Social Media Management',
      description: 'Build a vibrant community and engage your audience across all relevant platforms.',
      icon: 'Users'
    },
    {
      title: 'Email Marketing & Automation',
      description: 'Nurture leads and drive repeat business with personalized email campaigns.',
      icon: 'Mail'
    },
  ],

  process: [
    {
      step: 1,
      title: 'Audit & Analysis',
      description: 'We begin by conducting a deep dive into your current digital footprint—reviewing your website, social channels, content, SEO, paid media, and competitors. This allows us to uncover gaps, strengths, and hidden opportunities that set the foundation for growth.',
    },
    {
      step: 2,
      title: 'Strategy & Goal Setting',
      description: 'We collaborate with you to define clear objectives and KPIs. Using data-driven insights, we design a tailored marketing roadmap that aligns with your business goals, target audience, and industry trends—ensuring every move has purpose and direction.',
    },
    {
      step: 3,
      title: 'Campaign Execution',
      description: 'Our team brings the strategy to life by launching and managing multi-channel campaigns across SEO, social media, paid ads, email marketing, and content. Each campaign is optimized for reach, engagement, and conversion—crafted to resonate with your audience.',
    },
    {
      step: 4,
      title: 'Performance Tracking',
      description: 'We continuously track performance using advanced analytics and reporting tools. From engagement metrics to conversion rates, we provide clear, transparent insights so you can see exactly how your campaigns are performing in real time.',
    },
    {
      step: 5,
      title: 'Optimization & Scaling',
      description: 'With data as our guide, we refine strategies to boost performance, reduce wasted spend, and maximize ROI. Once proven, we scale winning campaigns to reach wider audiences and drive sustainable long-term growth.',
    }
  ],
  
  cta: {
      title: 'Ready to Dominate the Digital Space?',
      description: 'Let\'s talk about how our digital marketing expertise can help you achieve your business goals and outperform the competition.',
      buttonText: 'Get a Free Consultation',
      buttonLink: '/contact',
      backgroundImage: 'https://images.unsplash.com/photo-1646038572822-432f8ccf2522?q=80&w=687'
  }
};


export default function DigitalMarketingPage() {
    return (
        <ServiceDetailPage service={marketingService} />
    );
}
