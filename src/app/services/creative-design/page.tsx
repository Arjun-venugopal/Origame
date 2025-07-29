import ServiceDetailPage from "@/components/service-detail-page";
import { Brush } from "lucide-react";

export default function CreativeDesignPage() {
  const service = {
    title: "Creative Design",
    icon: Brush,
    description: "Our creative design services bring your vision to life with style and purpose. From a complete brand identity to stunning UI/UX for your app, we create designs that are not only beautiful but also solve real business problems.",
    image: "https://placehold.co/1200x600.png",
    imageHint: "ui ux design process",
    features: [
      "Branding & Identity Design",
      "UI/UX Design for Web and Mobile",
      "Marketing Collateral (Brochures, Flyers)",
      "Illustration & Iconography",
      "Presentation Design",
      "Packaging Design"
    ]
  };

  return <ServiceDetailPage service={service} />;
}
