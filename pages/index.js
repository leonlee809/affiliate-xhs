import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useRouter } from "next/router";

export default function Home() {
  const [link, setLink] = useState("");
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("refLink");
    if (saved) setLink(saved);
  }, []);

  const save = () => {
    if (!link || !link.includes("http")) {
      alert("请输入正确的 affiliate link");
      return;
    }
    localStorage.setItem("refLink", link);
    alert("已保存！");
    router.push("/generate");
  };

  return (
    <Layout>
      <div className="card">
        <h2>🔗 绑定你的 Affiliate Link</h2>
        <p>把你在 Child & Folks Affiliate 的专属推广链接粘贴在这里（只需一次）</p>
        <input
          className="input"
          placeholder="https://childandfolks.com/?ref=xxxx"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
        <div style={{marginTop:12}}>
          <button className="btn btn-primary" onClick={save}>保存并开始赚钱</button>
        </div>
      </div>
    </Layout>
  );
}