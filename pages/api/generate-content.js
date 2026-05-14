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
- 语气像普通妈妈
- 强调轻便、好收车、适合马来西亚天气
- 结尾引导留言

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

    let posts = JSON.parse(response.choices[0].message.content);

    // 🔥 多回复模板（随机）
    const replyTemplates = [
      `我整理好了给你👇\n${link}`,
      `这个我有详细整理，发你👇\n${link}`,
      `很多人问这个，我直接给你👇\n${link}`,
      `我最近也在用这个，给你参考👇\n${link}`,
      `我做了一份对比，直接看这里👇\n${link}`
    ];

    posts = posts.map((p) => {
      // 👉 随机选3个回复
      const shuffled = replyTemplates.sort(() => 0.5 - Math.random());

      return {
        ...p,
        replyOptions: shuffled.slice(0, 3),
        hashtags: [
          "#马来西亚宝宝推车",
          "#新手妈妈",
          "#宝宝出行",
          "#轻便推车",
          "#育儿分享",
        ],
      };
    });

    res.status(200).json({ posts });

  } catch (error) {
    console.error("AI ERROR:", error);

    res.status(500).json({
      error: error.message,
    });
  }
}
