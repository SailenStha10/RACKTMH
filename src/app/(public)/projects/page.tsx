import { mockImages } from "@/config/mock-images";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function ProjectsPage() {
  return <ComingSoon title="Projects" image={mockImages.packingBoxes} />;
}
