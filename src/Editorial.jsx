import React from 'react';
import articles from '../articles.json';
import './editorial.css';
export default function Editorial(){return <section className="insights31" id="insights"><div className="insights31-heading"><h2>Insights & Research.</h2><p>Practical perspectives on securing modern AI systems.</p></div><div className="editorial-grid">{articles.map(a=><article className="editorial-card" key={a.slug}><a href={'/insights/'+a.slug+'/'}><img src={'/covers/'+a.slug+'.svg'} alt=""/><div><small>{a.category}</small><h3>{a.title}</h3><span>Read article ↗</span></div></a></article>)}</div><a className="insights31-all" href="/insights/">View all insights ↗</a></section>}
