import { mockImages } from "@/config/mock-images";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function AnnouncementsPage() {
  return <ComingSoon title="Announcements" image={mockImages.studyGroup} />;
}
