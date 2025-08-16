
import { LineChart } from 'lucide-react';
import ServiceDetailPage from '../service-detail-page';

const marketingService = {
  title: 'Digital Marketing that Drives Growth',
  subtitle: 'Connecting Your Brand with the Right Audience',
  description: 'Amplify your reach and accelerate growth with our data-driven digital marketing strategies. We combine creativity and analytics to deliver campaigns that not only engage but also convert. From SEO to social media, we are your partners in navigating the digital landscape.',
  image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1374',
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
      description: 'We start by analyzing your current digital footprint and identifying opportunities.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'data analysis'
    },
    {
      step: 2,
      title: 'Strategy & Goal Setting',
      description: 'Developing a custom marketing roadmap with clear, measurable KPIs.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'marketing strategy'
    },
    {
      step: 3,
      title: 'Campaign Execution',
      description: 'Launching and managing multi-channel campaigns tailored to your audience.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'campaign launch'
    },
    {
      step: 4,
      title: 'Performance Tracking',
      description: 'Continuously monitoring campaign performance and providing transparent reports.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'analytics dashboard'
    },
    {
      step: 5,
      title: 'Optimization & Scaling',
      description: 'Refining strategies based on data to maximize ROI and scale your success.',
      image: 'https://placehold.co/600x400.png',
      imageHint: 'business growth'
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
        <ServiceDetailPage service={marketingService}>
            <LineChart />
        </ServiceDetailPage>
    );
}
