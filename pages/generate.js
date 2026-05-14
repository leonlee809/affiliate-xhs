import { useState } from "react";

export default function GeneratePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refLink, setRefLink] = useState("");
  const [tab, setTab] = useState("generate");

  const generate = async () => {
    if (!refLink) {
      alert("请先填写你的 affiliate link");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/generate-content?ref=${encodeURIComponent(refLink)}`);
      const json = await res.json();

      // 获取图片
      const imgRes = await fetch("/api/get-images");
      const imgData = await imgRes.json();

      function shuffle(arr) {
        return arr.sort(() => 0.5 - Math.random());
      }

      // 每条文案配图
      json.posts = json.posts.map((post) => ({
        ...post,
        images: [
          ...shuffle(imgData.product).slice(0, 2),
          ...shuffle(imgData.scene).slice(0, 2),
          ...shuffle(imgData.baby).slice(0, 1),
        ],
      }));

      setData(json);
    } catch (err) {
      alert("生成失败");
    }

    setLoading(false);
  };

  const copyPost = async (post) => {
    const text = `${post.title}\n\n${post.content}\n\n${post.hashtags.join(" ")}`;
    await navigator.clipboard.writeText(text);
    alert("已复制文案");
  };

  const copyComment = async (post) => {
    await navigator.clipboard.writeText(post.comment);
    alert("已复制评论（含链接）");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🔥 AI 小红书带货系统 V2</h1>

      {/* 导航 */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab("generate")}>生成文案</button>
        <button onClick={() => setTab("link")}>我的链接</button>
      </div>

      {/* 链接页 */}
      {tab === "link" && (
        <div>
          <h3>填写你的 Affiliate Link</h3>
          <input
            style={{ width: "100%", padding: 10 }}
            value={refLink}
            onChange={(e) => setRefLink(e.target.value)}
          />
        </div>
      )}

      {/* 生成页 */}
      {tab === "generate" && (
        <>
          <input
            placeholder="粘贴你的 affiliate link"
            value={refLink}
            onChange={(e) => setRefLink(e.target.value)}
            style={{ width: "100%", padding: 10 }}
          />

          <br /><br />

          <button onClick={generate}>
            {loading ? "生成中..." : "🚀 生成文案"}
          </button>

          <br /><br />

          {data &&
            data.posts.map((post, i) => (
              <div key={i} style={{ border: "1px solid #ddd", padding: 15, marginBottom: 20 }}>
                <h3>🔥 文案 {i + 1}</h3>

                <b>标题：</b>
                <p>{post.title}</p>

                <b>内容：</b>
                <p>{post.content}</p>

                <b>标签：</b>
                <p>{post.hashtags.join(" ")}</p>

                <b>评论引导（带链接）：</b>
                <p>{post.comment}</p>

                <div style={{ marginTop: 10 }}>
                  <button onClick={() => copyPost(post)}>复制文案</button>
                  <button onClick={() => copyComment(post)}>复制评论</button>
                </div>

                <div style={{ marginTop: 10 }}>
                  {post.images.map((img, idx) => (
                    <img key={idx} src={img} width={120} style={{ marginRight: 10 }} />
                  ))}
                </div>
              </div>
            ))}
        </>
      )}
    </div>
  );
}
