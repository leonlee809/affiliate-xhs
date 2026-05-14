// /lib/imagePool.js

export const closeImages = Array.from({ length: 25 }, (_, i) =>
  `/images/close/${i + 1}.png`
);

export const sceneImages = Array.from({ length: 25 }, (_, i) =>
  `/images/scene/${i + 1}.png`
);

export const babyImages = Array.from({ length: 12 }, (_, i) =>
  `/images/baby/${i + 1}.png`
);