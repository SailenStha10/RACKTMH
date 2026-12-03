// Temporary stand-ins until real club photos exist. Sources and licence are in
// public/mock/SOURCES.md. Alt text says "Sample photo" because none of these
// show the club, its members or its work.
const photo = (name: string, subject: string) => ({
  src: `/mock/${name}.jpg`,
  alt: `Sample photo: ${subject}`,
});

export const mockImages = {
  youthGroup: photo("youth-group", "young people sitting together outdoors"),
  friendsSeated: photo("friends-seated", "friends sitting arm in arm"),
  handsTogether: photo("hands-together", "hands stacked together"),
  beachCleanup: photo("beach-cleanup", "volunteers collecting litter"),
  schoolChildren: photo(
    "school-children",
    "school children smiling and waving",
  ),
  audience: photo("audience", "an audience at an evening event"),
  discussion: photo("discussion", "a group discussion"),
  packingBoxes: photo("packing-boxes", "volunteers loading supply boxes"),
  sapling: photo("sapling", "hands holding a young plant"),
  paintedHands: photo("painted-hands", "painted hands forming a heart"),
  friendsSunset: photo("friends-sunset", "friends standing together at sunset"),
  volunteer: photo("volunteer", "a volunteer at an event"),
  studyGroup: photo("study-group", "people working together in a library"),
  teamCircle: photo("team-circle", "a team joining hands in a circle"),
  himalaya: photo("himalaya", "Himalayan mountains in Nepal"),
} as const;

/** Illustrated avatars for leadership cards. */
export const mockAvatars = [1, 2, 3, 4, 5].map((n) => `/mock/avatar-${n}.svg`);

export type MockImage = (typeof mockImages)[keyof typeof mockImages];
