import ServiceDetailPage from "@/components/service-detail-page";
import { ThumbsUp } from "lucide-react";

export default function SocialMediaPromotionPage() {
  const service = {
    title: "Social Media Promotion",
    icon: ThumbsUp,
    description: "Boost your brand's online presence with our strategic social media promotion services. We create and manage targeted campaigns that increase your reach, engagement, and conversions across various social platforms.",
    image: "https://placehold.co/1200x600.png",
    imageHint: "social media marketing campaign",
    features: [
      "Paid Advertising Campaigns (Facebook, Instagram, LinkedIn)",
      "Content Creation & Curation",
      "Influencer Marketing",
      "Audience Growth Strategies",
      "Performance Tracking & Reporting",
      "Giveaways & Contests"
    ]
  };

  return <ServiceDetailPage service={service} />;
}
