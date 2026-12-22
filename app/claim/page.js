"use client";
import {useEffect,useState} from "react";
import Form,{Field} from "../Form";
export default function Page(){
 const [items,set]=useState([]);
 useEffect(()=>{fetch("/api/products").then(r=>r.ok?r.json():[]).then(set)},[]);
 return <Form action="claim" title="Claim a sample" button="Get my code">
 <label>Product<select name="pid" required>{items.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
 <Field label="Phone (10 digits)" name="phone" pattern="[0-9]{10}" inputMode="numeric"/>
 <label><input type="checkbox" name="consent" required/>I am 18 or older and agree to my number and answers being used for this study.</label></Form>}
