export default async function handler(req, res) {
  try {
    const results = [];

    for (let i = 0; i < 3; i++) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 1,
          messages: [
            {
              role: "system",
              content: "你是小红书爆款写手",
            },
            {
              role: "user",
              content: `
写一篇小红书文案（马来西亚用户）：

产品：宝宝推车

要求：
- 不要提任何品牌
- 不要说“我宝宝”“我自己在用”
- 不能假装是本人使用体验
- 语气像“最近在研究/发现/对比后分享”
- 200-400字
- 分段 + emoji
- 内容要有真实痛点（轻便、收车、天气等）
- 用“很多妈妈会…”、“这种设计…”这类表达
- 最后一段必须引导留言（例如：留言“推车”我发你）
- 不要放链接
- 标签必须是马来西亚本地

标题要求：
- 必须吸引点击
- 可用：后悔、才发现、原来、真的差很多

输出JSON：
{
"title": "",
"content": "",
"hashtags": []
}
`,
            },
          ],
        }),
      });

      const data = await response.json();

      let parsed;

      try {
        parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
      } catch {
        parsed = {};
      }

      // ✅ 强制兜底（关键）
      const safePost = {
        title: parsed.title || "这个宝宝推车真的太香了😭",
        content:
          parsed.content ||
          "作为一个宝妈，这款推车真的让我轻松很多，出门方便很多...",
        hashtags: Array.isArray(parsed.hashtags)
          ? parsed.hashtags
          : [
              "#马来西亚宝宝推车",
              "#新手妈妈推荐",
              "#遛娃神器",
            ],
      };

      const imageSets = [
        ["/images/1.jpg", "/images/2.jpg"],
        ["/images/3.jpg", "/images/4.jpg"],
        ["/images/5.jpg", "/images/6.jpg"],
      ];

      safePost.images =
        imageSets[Math.floor(Math.random() * imageSets.length)];

      results.push(safePost);
    }

    res.status(200).json({ posts: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "生成失败" });
  }
}