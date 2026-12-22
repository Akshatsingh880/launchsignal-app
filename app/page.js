export default function Home(){return <>
<section className="hero"><h1>Know what customers think before you launch</h1>
<p>Put your new product in people’s hands, hear what they would change and decide with evidence.</p>
<div className="actions"><a className="primary" href="/submit">Submit a product</a><a href="/claim">Claim a sample</a></div></section>
<h2><span>How it works</span></h2>
<ol className="grid" style={{listStyle:"none",padding:0}}>{[["1. List","Founders submit a product and our team reviews it."],["2. Try","People claim one sample and collect it at a stall."],["3. Learn","Their ratings and comments become a clear report."]].map(([t,d])=><li className="card" key={t} style={{textIndent:0,padding:20}}><h3>{t}</h3>{d}</li>)}</ol>
<p><a href="/staff">Stall staff sign in</a></p></>}
