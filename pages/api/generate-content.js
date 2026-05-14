import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  try {
    const { ref } = req.query;

    const personas = ["新手妈妈", "职场妈妈", "精致妈妈", "二胎妈妈"];
    const scenarios = ["逛商场", "旅行", "日常出门", "上下车"];

    const persona = personas[Math.floor(Math.random() * personas.length)];
    const scene = scenarios[Math.floor(Math.random() * scenarios.length)];

    const prompt = `
你是一个${persona}，在马来西亚。

写3条小红书宝宝推车分享：

要求：
- 每条200-350字
- 不要像广告
- 像真实分享
- 带一点情绪（惊喜/吐槽）
- 结尾引导留言（不要放链接）

必须包含：
- 马来西亚天气炎热
- 推车轻便、好收
- 使用场景：${scene}

返回JSON格式：
{
  posts:[
    {title:"",content:"",hashtags:["","#"]},
    {title:"",content:"",hashtags:["","#"]},
    {title:"",content:"",hashtags:["","#"]}
  ]
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
    });

    let text = completion.choices[0].message.content;

    // 尝试解析JSON
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      return res.status(500).json({ error: "AI返回格式错误", raw: text });
    }

    // 加评论（带link）
    json.posts = json.posts.map((p) => ({
      ...p,
      comment: `有妈妈问我，我整理好了👇\n${ref}`,
    }));

    res.status(200).json(json);
  } catch (err) {
    res.status(500).json({ error: "server error", detail: err.message });
  }
}
