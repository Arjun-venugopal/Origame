import ServiceDetailPage from "@/components/service-detail-page";
import { Users } from "lucide-react";

export default function SocialMediaManagingPage() {
  const service = {
    title: "Social Media Managing",
    icon: Users,
    description: "Let us handle your day-to-day social media activities. We engage your audience, post consistent content, and manage your community, so you can focus on running your business. Our goal is to build a loyal and active following for your brand.",
    image: "https://placehold.co/1200x600.png",
    imageHint: "community management dashboard",
    features: [
      "Content Calendar & Scheduling",
      "Community Engagement & Moderation",
      "Reputation Management",
      "Follower Interaction",
      "Brand Voice Development",
      "Monthly Analytics Reports"
    ]
  };

  return <ServiceDetailPage service={service} />;
}
