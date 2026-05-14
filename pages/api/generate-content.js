import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  try {
    const { ref } = req.query;

    const link = ref || "https://www.childandfolks.com/";

    const prompt = `
你是一个马来西亚母婴博主，请生成3篇小红书风格内容。

要求：
- 每篇200–500字
- 不要提及具体品牌名称
- 风格：分享发现 + 引导留言/点击
- 语气自然真实，不像广告
- 强调：轻便、好收车、适合马来西亚天气
- 最后引导点击链接

输出格式：
JSON数组，每个包含：
{
"title": "",
"content": "",
"hashtags": []
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: "你是小红书爆款文案专家" },
        { role: "user", content: prompt },
      ],
      temperature: 0.9,
    });

    let text = response.choices[0].message.content;

    let posts;
    try {
      posts = JSON.parse(text);
    } catch (e) {
      return res.status(500).json({ error: "AI返回格式错误", raw: text });
    }

    // 👉 加 affiliate link + CTA
    posts = posts.map((p) => ({
      ...p,
      content:
        p.content +
        `\n\n👉 点击这里直接查看\n${link}\n`,
      hashtags: [
        "#马来西亚宝宝推车",
        "#新手妈妈",
        "#宝宝出行",
        "#轻便推车",
        "#育儿分享",
      ],
    }));

    res.status(200).json({ posts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
