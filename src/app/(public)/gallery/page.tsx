import { mockImages } from "@/config/mock-images";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function GalleryPage() {
  return <ComingSoon title="Gallery" image={mockImages.teamCircle} />;
}
