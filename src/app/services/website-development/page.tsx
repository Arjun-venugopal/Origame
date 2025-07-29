import ServiceDetailPage from "@/components/service-detail-page";
import { Code } from "lucide-react";

export default function WebsiteDevelopmentPage() {
  const service = {
    title: "Website Development",
    icon: Code,
    description: "We craft modern, responsive, and high-performing websites that not only look great but also drive results. Our development process is centered around your business goals, ensuring a product that is both user-friendly and scalable.",
    image: "https://placehold.co/1200x600.png",
    imageHint: "modern website design",
    features: [
      "Custom Web Design & Development",
      "E-commerce Solutions",
      "Content Management Systems (CMS)",
      "Responsive Design for all devices",
      "Performance Optimization",
      "SEO-friendly architecture"
    ]
  };

  return <ServiceDetailPage service={service} />;
}
