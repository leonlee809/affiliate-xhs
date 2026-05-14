<h1>NEW VERSION 999</h1>
import { useState } from "react";

export default function GeneratePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refLink, setRefLink] = useState("");

  const generate = async () => {
    if (!refLink) {
      alert("请先填写你的 affiliate link");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `/api/generate-content?ref=${encodeURIComponent(refLink)}`
      );
      const json = await res.json();

      setData(json);
    } catch (err) {
      alert("生成失败，请重试");
    }

    setLoading(false);
  };

  const copyText = async (text) => {
    await navigator.clipboard.writeText(text);
    alert("已复制");
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h2>🔥 AI 小红书带货生成器（Child & Folks）</h2>

      {/* 输入 affiliate link */}
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="粘贴你的 affiliate link"
          value={refLink}
          onChange={(e) => setRefLink(e.target.value)}
          style={{ width: "100%", padding: 10 }}
        />
      </div>

      {/* 生成按钮 */}
      <button onClick={generate} disabled={loading}>
        {loading ? "生成中..." : "🚀 生成文案（自动引导评论）"}
      </button>

      {/* 输出内容 */}
      {data?.posts?.map((post, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            marginTop: 20,
            borderRadius: 10,
          }}
        >
          <h3>🔥 文案 {i + 1}</h3>

          {/* 标题 */}
          <b>标题：</b>
          <textarea
            value={post.title}
            readOnly
            style={{ width: "100%", height: 50 }}
          />

          {/* 内容 */}
          <b>文案：</b>
          <textarea
            value={post.content}
            readOnly
            style={{ width: "100%", height: 180 }}
          />

          {/* 标签 */}
          <b>标签：</b>
          <div style={{ marginBottom: 10 }}>
            {Array.isArray(post.hashtags)
              ? post.hashtags.join(" ")
              : ""}
          </div>

          {/* 一键复制整条 */}
          <button
            onClick={() =>
              copyText(
                `${post.title}\n\n${post.content}\n\n${post.hashtags.join(" ")}`
              )
            }
          >
            📋 复制整条文案
          </button>

          {/* 🔥 多回复系统 */}
          <div style={{ marginTop: 20 }}>
            <b>💬 评论回复（选一个用）：</b>

            {post.replyOptions?.map((reply, idx) => (
              <div key={idx} style={{ marginTop: 10 }}>
                <textarea
                  value={reply}
                  readOnly
                  style={{ width: "100%", height: 60 }}
                />

                <button
                  onClick={() => copyText(reply)}
                  style={{ marginTop: 5 }}
                >
                  复制回复 {idx + 1}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
