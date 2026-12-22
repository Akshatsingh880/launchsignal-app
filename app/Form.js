"use client";
import {useState} from "react";
export default function Form({action,title,button,children,onData}){
 const [msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
 async function send(e){
  e.preventDefault();setBusy(true);
  const body=Object.fromEntries(new FormData(e.target,e.nativeEvent.submitter));
  try{const r=await fetch("/api/"+action,{method:"POST",body:JSON.stringify(body)});const j=await r.json();setMsg(j.message);onData?.(j)}
  catch{setMsg("Could not connect. Try again.")}
  setBusy(false);
 }
 return <form onSubmit={send}><h2><span>{title}</span></h2>{children}<button disabled={busy}>{button}</button><p id="msg" role="status">{msg}</p></form>
}
export const Field=({label,...p})=><label>{label}<input required {...p}/></label>;
