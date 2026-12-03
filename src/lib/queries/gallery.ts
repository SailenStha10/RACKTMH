// Database is disabled for the frontend-only phase. Re-point this to Prisma
// (see git history before this change) when the backend work resumes.
import "server-only";

import { mockImages } from "@/config/mock-images";
import type { GalleryAlbumCard } from "@/types/public";

// Mock albums: generic category names over sample photos.
const MOCK_ALBUMS: GalleryAlbumCard[] = [
  { title: "Community service", image: mockImages.packingBoxes },
  { title: "Environment", image: mockImages.beachCleanup },
  { title: "Fellowship", image: mockImages.friendsSunset },
  { title: "Teamwork", image: mockImages.teamCircle },
  { title: "Learning", image: mockImages.studyGroup },
  { title: "Volunteering", image: mockImages.volunteer },
  { title: "Together", image: mockImages.paintedHands },
].map(({ title, image }) => ({
  id: image.src,
  slug: title.toLowerCase().replace(/ /g, "-"),
  title,
  coverUrl: image.src,
  imageCount: 1,
}));

export async function getGalleryAlbums(
  limit: number,
): Promise<GalleryAlbumCard[]> {
  return MOCK_ALBUMS.slice(0, limit);
}
