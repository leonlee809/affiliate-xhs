import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="container">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <b>💰 Child & Folks Affiliate</b>
        <div style={{display:"flex",gap:12}}>
          <Link href="/">绑定链接</Link>
          <Link href="/generate">发帖工具</Link>
          <Link href="/dashboard">我的收益</Link>
        </div>
      </div>
      {children}
    </div>
  );
}