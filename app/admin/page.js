"use client";
import {useState} from "react";
import Form,{Field} from "../Form";
const pct=(n,d)=>d?Math.round(n/d*100):0;
const Bar=({label,n,d})=><div>{label}: {n} ({pct(n,d)}%)<i className="bar" style={{"--w":pct(n,d)+"%"}}/></div>;
export default function Page(){
 const [items,set]=useState(null);
 const claims=(items||[]).flatMap(p=>p.claims);
 const stats=[["Products",items?.length],["Samples claimed",claims.length],["Handed over",claims.filter(c=>c.redeemed_at).length],["Reviews",claims.filter(c=>c.answers).length]];
 return <div className="dash"><Form action="admin" title="Dashboard" button={items?"Refresh":"Open dashboard"} onData={j=>j.products&&set(j.products)}>
 <Field label="Admin password" name="password" type="password"/>
 {items&&<><div className="grid">{stats.map(([t,n])=><div className="card" key={t}>{t}<span className="num">{n}</span></div>)}</div>
 {items.length===0&&<p>No products yet. Submissions will appear here.</p>}
 <div className="grid">{items.map(p=>{
 const given=p.claims.filter(c=>c.redeemed_at).length,r=p.claims.filter(c=>c.answers).map(c=>c.answers);
 return <div className="card" key={p.id}><h3>{p.name}</h3><p>{p.live?"Live":"Waiting for approval"}. ₹{p.price}, {p.stock} samples.</p>
 {!p.live&&<button name="approve" value={p.id}>Approve listing</button>}
 <Bar label="Claimed" n={p.claims.length} d={p.stock}/><Bar label="Handed over" n={given} d={p.claims.length}/><Bar label="Reviewed" n={r.length} d={given}/>
 {r.length>0?<><p>Average taste: <b>{(r.reduce((s,a)=>s+a.taste,0)/r.length).toFixed(1)} / 5</b></p>
 {["Yes","Maybe","No"].map(v=><Bar key={v} label={"Would buy: "+v} n={r.filter(a=>a.buy===v).length} d={r.length}/>)}
 <ul>{r.filter(a=>a.change).map((a,i)=><li key={i}>“{a.change}”</li>)}</ul></>:<p>No reviews yet.</p>}</div>})}</div></>}
 </Form></div>}
