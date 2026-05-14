const OpenAI = require("openai");

export default async function handler(req, res) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const { ref } = req.query;
    const link = ref || "https://www.childandfolks.com/";

    const prompt = `
你是马来西亚小红书母婴博主，请生成3篇内容。

要求：
- 每篇200-400字
- 不要出现任何链接
- 不要提品牌
- 风格真实分享，不像广告
- 强调轻便、好收车、适合马来西亚天气
- 结尾必须引导用户留言

结尾参考：
“留言‘推车’我发你详细推荐”
“想看完整整理可以留言，我发你”

输出JSON：
[
  {
    "title": "",
    "content": "",
    "hashtags": []
  }
]
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "你是爆款种草文案专家" },
        { role: "user", content: prompt },
      ],
      temperature: 0.9,
    });

    let text = response.choices[0].message.content;

    let posts = JSON.parse(text);

    // 👉 自动生成评论回复（带link）
    posts = posts.map((p) => ({
      ...p,
      reply: `给你整理好了👇\n${link}`,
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
    console.error("AI ERROR:", error);

    res.status(500).json({
      error: error.message,
    });
  }
}
