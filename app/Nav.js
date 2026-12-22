"use client";
import {usePathname} from "next/navigation";
export default function Nav(){const path=usePathname();
return <nav aria-label="Main">{[["/","Home"],["/submit","Submit"],["/claim","Claim"],["/feedback","Review"],["/admin","Admin"]].map(([h,t])=><a key={h} href={h} className={path===h?"on":""} aria-current={path===h?"page":undefined}>{t}</a>)}</nav>}
