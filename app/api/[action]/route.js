import {createClient} from "@supabase/supabase-js";
export const dynamic="force-dynamic";
const db=()=>createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SECRET_KEY,{auth:{persistSession:false}});
const reply=(message,status=200,extra={})=>Response.json({message,...extra},{status});
const allowed=(given,key)=>Boolean(process.env[key])&&given===process.env[key];
export async function GET(){
 const {data,error}=await db().from("products").select("id,name").eq("live",true);
 return error?reply("Database error",500):Response.json(data);
}
export async function POST(req,{params}){
 const {action}=await params, d=await req.json(), s=db();
 const code=String(d.code||"").trim().toUpperCase();
 if(action==="list"){
  const name=String(d.name||"").trim().slice(0,60);
  if(!name)return reply("Enter a product name.",400);
  const {error}=await s.from("products").insert({name,price:+d.price,stock:+d.stock});
  return error?reply("Check the details and try again.",400):reply("Sent for review.");
 }
 if(action==="claim"){
  if(!/^[0-9]{10}$/.test(d.phone)||!d.consent)return reply("Enter a 10 digit number and give consent.",400);
  const c=crypto.randomUUID().slice(0,6).toUpperCase();
  const {data,error}=await s.rpc("claim_sample",{p:+d.pid,ph:d.phone,c});
  if(error)return reply("Could not claim. Try again.",500);
  return data==="ok"?reply("Show this code at the stall: "+c):reply(data,400);
 }
 if(action==="redeem"){
  if(!allowed(d.password,"STAFF_PASSWORD"))return reply("Wrong password.",401);
  const {data}=await s.from("claims").update({redeemed_at:new Date().toISOString()}).eq("code",code).is("redeemed_at",null).select();
  return data?.length?reply("Redeemed. Hand over one pack."):reply("Code not found or already used.",400);
 }
 if(action==="feedback"){
  const answers={taste:+d.taste,buy:String(d.buy),change:String(d.change||"").slice(0,300)};
  if(!(answers.taste>=1&&answers.taste<=5))return reply("Rate the taste from 1 to 5.",400);
  const {data}=await s.from("claims").update({answers}).eq("code",code).not("redeemed_at","is",null).is("answers",null).select();
  return data?.length?reply("Feedback sent. Thank you."):reply("Use a redeemed code that has no feedback yet.",400);
 }
 if(action==="admin"){
  if(!allowed(d.password,"ADMIN_PASSWORD"))return reply("Wrong password.",401);
  if(d.approve)await s.from("products").update({live:true}).eq("id",+d.approve);
  const {data,error}=await s.from("products").select("id,name,price,stock,live,claims(redeemed_at,answers)").order("id");
  return error?reply("Database error",500):reply("Loaded.",200,{products:data});
 }
 return reply("Not found",404);
}
