import { mockImages } from "@/config/mock-images";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function TeamPage() {
  return <ComingSoon title="Our Team" image={mockImages.youthGroup} />;
}
