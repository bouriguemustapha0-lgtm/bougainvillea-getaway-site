// Light WebP versions of every photo, with a smaller variant for small screens.
import gardenSm from "@/assets/garden-640.webp";
import gardenLg from "@/assets/garden-1024.webp";
import exteriorSm from "@/assets/exterior-640.webp";
import exteriorLg from "@/assets/exterior-1024.webp";
import loungeSm from "@/assets/lounge-640.webp";
import loungeLg from "@/assets/lounge-1024.webp";
import domeInteriorSm from "@/assets/dome-interior-640.webp";
import domeInteriorLg from "@/assets/dome-interior-1024.webp";
import poolUmbrellaSm from "@/assets/pool-umbrella-640.webp";
import poolUmbrellaLg from "@/assets/pool-umbrella-1024.webp";
import ducksSm from "@/assets/ducks-640.webp";
import ducksLg from "@/assets/ducks-1024.webp";
import roomTwinBedsSm from "@/assets/room-twin-beds-640.webp";
import roomTwinBedsLg from "@/assets/room-twin-beds-1024.webp";
import roomSuiteSm from "@/assets/room-suite-640.webp";
import roomSuiteLg from "@/assets/room-suite-1024.webp";
import roomSuiteInteriorSm from "@/assets/room-suite-interior-640.webp";
import roomSuiteInteriorLg from "@/assets/room-suite-interior-1024.webp";
import breakfast from "@/assets/breakfast.webp";
import terrace from "@/assets/terrace.webp";
import heroPool from "@/assets/hero-pool.webp";
import roomArt from "@/assets/room-art.webp";
import roomDetail from "@/assets/room-detail.webp";
import hero800 from "@/assets/hero-dome-800.webp";
import hero1200 from "@/assets/hero-dome-1200.webp";
import hero1600 from "@/assets/hero-dome-1600.webp";

export type Photo = { src: string; srcSet?: string };

function sized(sm: string, lg: string): Photo {
  return { src: lg, srcSet: `${sm} 640w, ${lg} 1024w` };
}

function one(src: string): Photo {
  return { src };
}

export const photos = {
  garden: sized(gardenSm, gardenLg),
  exterior: sized(exteriorSm, exteriorLg),
  lounge: sized(loungeSm, loungeLg),
  domeInterior: sized(domeInteriorSm, domeInteriorLg),
  poolUmbrella: sized(poolUmbrellaSm, poolUmbrellaLg),
  ducks: sized(ducksSm, ducksLg),
  roomTwinBeds: sized(roomTwinBedsSm, roomTwinBedsLg),
  roomSuite: sized(roomSuiteSm, roomSuiteLg),
  roomSuiteInterior: sized(roomSuiteInteriorSm, roomSuiteInteriorLg),
  breakfast: one(breakfast),
  terrace: one(terrace),
  heroPool: one(heroPool),
  roomArt: one(roomArt),
  roomDetail: one(roomDetail),
  heroDome: <Photo>{ src: hero1600, srcSet: `${hero800} 800w, ${hero1200} 1200w, ${hero1600} 1600w` },
} satisfies Record<string, Photo>;
