export default function handler(req, res) {
  res.status(200).json({
    product: [
      "/images/product/1.png",
      "/images/product/2.png",
      "/images/product/3.png",
    ],
    scene: [
      "/images/scene/1.png",
      "/images/scene/2.png",
      "/images/scene/3.png",
    ],
    baby: [
      "/images/baby/1.png",
      "/images/baby/2.png",
    ],
  });
}
