import { useState } from "react";
import Layout from "../components/Layout";
import { closeImages, sceneImages, babyImages } from "../lib/imagePool";
import { getImageSet } from "../lib/imageSelector";
import { useEffect } from "react";

export default function GeneratePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePool, setImagePool] = useState({
  close: [],
  scene: [],
  baby: [],
});

useEffect(() => {
  const fetchImages = async () => {
    const res = await fetch("/api/get-images");
    const data = await res.json();
    setImagePool(data);
  };

  fetchImages();
}, []);

  // 👉 安全处理hashtags
  const safeHashtags = (tags) => {
    if (!tags) return "";
    if (Array.isArray(tags)) return tags.join(" ");
    if (typeof tags === "string") return tags;
    return "";
  };

  // 👉 拼接完整文案（含affiliate link）
  const getFullText = (post) => {
    const ref = localStorage.getItem("refLink") || "";

    let refCode = ref;

    try {
      if (ref.includes("ref=")) {
        refCode = ref.split("ref=")[1];
      }
    } catch {}

    const finalLink = `${refCode}`;

    return (
      (post.title || "") +
      "\n\n" +
      (post.content || "") +
      "\n\n👉 点击这里直接查看👇\n" +
      finalLink +
      "\n\n" +
      safeHashtags(post.hashtags)
    );
  };

  // 👉 AI生成
  const generate = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/generate-content");
      const json = await res.json();

      // 👉 加图片（防重复系统）
      const postsWithImages = (json.posts || []).map((post) => ({
  ...post,
  images: getImageSet({
    closeImages: imagePool.close,
    sceneImages: imagePool.scene,
    babyImages: imagePool.baby,
  }),
}));

      setData({ posts: postsWithImages });
    } catch (e) {
      alert("生成失败，请重试");
    }

    setLoading(false);
  };

  // 👉 复制
  const copyPost = async (post) => {
    const ref = localStorage.getItem("refLink");

    if (!ref) {
      alert("请先填写你的 affiliate link");
      return;
    }

    await navigator.clipboard.writeText(getFullText(post));
    alert("已复制（含你的专属链接）");
  };

  // 👉 发帖
  const postToXHS = async (post) => {
    const ref = localStorage.getItem("refLink");

    if (!ref) {
      alert("请先填写你的 affiliate link");
      return;
    }

    await navigator.clipboard.writeText(getFullText(post));

    // 👉 打开小红书（手机有效）
    window.location.href = "xhsdiscover://publish";
  };

  return (
    <Layout>
      <div className="card">
        <h2>🔥 一键生成并发帖</h2>

        <button className="btn btn-primary" onClick={generate}>
          {loading ? "生成中..." : "AI生成文案"}
        </button>

        {/* 👉 渲染文案 */}
        {data?.posts?.length > 0 && (
          <div style={{ marginTop: 20 }}>
            {data.posts.map((post, i) => (
              <div key={i} className="card" style={{ marginTop: 20 }}>
                <h3>🔥 文案 {i + 1}</h3>

                <b>完整内容（含链接）：</b>
                <textarea
                  value={getFullText(post)}
                  readOnly
                  style={{ height: 200 }}
                />

                <b>图片：</b>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    marginTop: 10,
                  }}
                >
                  {post.images?.map((img, idx) => (
                    <div key={idx}>
                      <img src={img} width={100} />
                      <br />
                      <a href={img} download>
                        <button>下载</button>
                      </a>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 10 }}>
                  <button onClick={() => copyPost(post)}>复制</button>
                  <button onClick={() => postToXHS(post)}>
                    🚀 发这一条
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}