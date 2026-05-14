export default function StatCard({ title, value }) {
  return (
    <div className="card" style={{flex:1, minWidth:160}}>
      <div style={{color:"#888", fontSize:12}}>{title}</div>
      <div style={{fontSize:22, fontWeight:"bold", marginTop:6}}>{value}</div>
    </div>
  );
}