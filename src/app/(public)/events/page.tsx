import { mockImages } from "@/config/mock-images";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function EventsPage() {
  return <ComingSoon title="Events" image={mockImages.audience} />;
}
