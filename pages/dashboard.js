import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    posts: 0,
    clicks: 0,
  });

  useEffect(() => {
    // 👉 暂时用假数据（之后可以接你自己的 tracking）
    setStats({
      posts: 3,
      clicks: 28,
    });
  }, []);

  const ref =
    typeof window !== "undefined"
      ? localStorage.getItem("refLink")
      : "";

  return (
    <Layout>
      {/* 📊 数据 */}
      <div className="row">
        <StatCard title="今日发帖" value={stats.posts} />
        <StatCard title="点击数" value={stats.clicks} />
      </div>

      {/* 🔥 今日任务 */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>🔥 今日任务</h3>
        <p>发3条小红书 → 奖励 RM10</p>
        <button className="btn btn-primary">我已完成</button>
      </div>

      {/* 🏆 排行榜 */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>🏆 Top Affiliate</h3>
        <p>1️⃣ 贪吃的猫 – 最活跃</p>
        <p>2️⃣ Joycelyn – 高点击</p>
        <p>3️⃣ 好物分享 – 稳定输出</p>
      </div>

      {/* 🔗 推广链接 */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>你的专属推广链接</h3>
        <div style={{ wordBreak: "break-all" }}>
          {ref || "未绑定"}
        </div>
      </div>

      {/* 💰 跳转佣金 */}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>💰 佣金与提现</h3>
        <p>查看佣金与提款，请前往 Child & Folks Affiliate</p>

        <button
          className="btn btn-primary"
          onClick={() =>
            window.open(
              "https://www.childandfolks.com/affiliate-login",
              "_blank"
            )
          }
        >
          查看佣金
        </button>
      </div>
    </Layout>
  );
}