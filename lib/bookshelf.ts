export type ShelfBookRecord = {
  src: string;
  width: number;
  height: number;
  title: string;
  alt: string;
  href: string;
  author: string;
  spineColor: string;
  spineInk: string;
};

export type ShelfPose = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotateY: number;
};

export const COVER_WIDTH = 190;
export const SPINE_GAP = 3;
export const DEFAULT_SPINE = 24;

export function coverRatio(width: number, height: number) {
  return height / width;
}

export function bookDims(book: ShelfBookRecord, unit: number) {
  const width = COVER_WIDTH * unit;
  return {
    width,
    height: width * coverRatio(book.width, book.height),
    thickness: DEFAULT_SPINE * unit,
  };
}

export function shelfUnit(stageWidth: number, bookCount: number) {
  const natural = bookCount * (DEFAULT_SPINE + SPINE_GAP);
  const fitted = (stageWidth * 0.88) / Math.max(natural, 1);
  return Math.min(1.25, Math.max(0.78, fitted));
}

export function poseTransform(pose: ShelfPose) {
  return `translate3d(${pose.x}px, ${pose.y}px, ${pose.z}px) scale3d(${pose.scale}, ${pose.scale}, ${pose.scale}) rotateY(${pose.rotateY}deg)`;
}

export function restPose(book: ShelfBookRecord, unit: number): ShelfPose {
  return {
    x: 0,
    y: 0,
    z: -bookDims(book, unit).width / 2,
    scale: 1,
    rotateY: 90,
  };
}

export function pulledPose(book: ShelfBookRecord, unit: number): ShelfPose {
  return {
    x: 0,
    y: -12,
    z: bookDims(book, unit).width / 2 + 30,
    scale: 1,
    rotateY: 90,
  };
}
