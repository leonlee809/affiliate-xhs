import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const basePath = path.join(process.cwd(), "public/images");

  const getImages = (folder) => {
    const folderPath = path.join(basePath, folder);

    try {
      const files = fs.readdirSync(folderPath);

      return files
        .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
        .map((file) => `/images/${folder}/${file}`);
    } catch {
      return [];
    }
  };

  res.status(200).json({
    close: getImages("close"),
    scene: getImages("scene"),
    baby: getImages("baby"),
  });
}