// /lib/imageSelector.js

function shuffle(arr) {
  return [...arr].sort(() => 0.5 - Math.random());
}

// 从数组中选N个，排除已使用
function pickUnique(pool, count, usedSet) {
  const available = pool.filter((img) => !usedSet.has(img));
  const source = available.length >= count ? available : pool; // 不够就回退全池
  return shuffle(source).slice(0, count);
}

// 获取用户已用图片（本地缓存）
function getUsedImages() {
  try {
    const data = JSON.parse(localStorage.getItem("usedImages") || "[]");
    return new Set(data);
  } catch {
    return new Set();
  }
}

// 保存使用记录（限制长度，避免无限增长）
function saveUsedImages(newImgs) {
  try {
    const prev = JSON.parse(localStorage.getItem("usedImages") || "[]");
    const merged = [...new Set([...newImgs, ...prev])].slice(0, 200); // 最多记200张
    localStorage.setItem("usedImages", JSON.stringify(merged));
  } catch {}
}

// 主函数：生成一组5张（2近+2景+1宝宝）
export function getImageSet({ closeImages, sceneImages, babyImages }) {
  const used = getUsedImages();

  const selected = [
    ...pickUnique(closeImages, 2, used),
    ...pickUnique(sceneImages, 2, used),
    ...pickUnique(babyImages, 1, used),
  ];

  // 更新使用记录
  saveUsedImages(selected);

  return selected;
}