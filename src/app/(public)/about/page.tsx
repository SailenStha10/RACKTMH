import { mockImages } from "@/config/mock-images";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function AboutPage() {
  return <ComingSoon title="About Us" image={mockImages.friendsSeated} />;
}
