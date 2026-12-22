"use client";
import {useState} from "react";
import Form,{Field} from "../Form";
export default function Page(){
 const [items,set]=useState([]);
 return <Form action="admin" title="Listings and reports" button="Load" onData={j=>j.products&&set(j.products)}>
 <Field label="Admin password" name="password" type="password"/>
 {items.map(p=>{const r=p.claims.filter(c=>c.answers).map(c=>c.answers);return <div className="box" key={p.id}><h3>{p.name}</h3>
 <p>{p.claims.length} claimed, {r.length} responses{r.length>0&&`, taste ${(r.reduce((s,a)=>s+a.taste,0)/r.length).toFixed(1)} / 5, ${r.filter(a=>a.buy==="Yes").length} would buy`}</p>
 <ul>{r.filter(a=>a.change).map((a,i)=><li key={i}>“{a.change}”</li>)}</ul>
 {!p.live&&<button name="approve" value={p.id}>Approve</button>}</div>})}</Form>}
