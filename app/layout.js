import "./globals.css";
const description="Test a new product with real customers before you fund the rollout.";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:"LaunchSignal",description,
 openGraph:{title:"LaunchSignal",description,images:["/og.png"]},twitter:{card:"summary_large_image"}};
export default function Layout({children}){return <html lang="en"><body><main><h1>LaunchSignal</h1>
<nav>{[["/","Founder"],["/claim","Claim"],["/feedback","Review"],["/staff","Staff"],["/admin","Admin"]].map(([h,t])=><a key={h} href={h}>{t}</a>)}</nav>
{children}</main></body></html>}
