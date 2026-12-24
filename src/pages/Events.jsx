import { useState } from 'react'
import { events } from '../data/content.js'
export default function Events(){
  const [done,setDone]=useState(false)
  return (<section className="section page cream"><div className="container"><p className="eyebrow">Events</p><h1>Events</h1><p className="section-intro">Event dates are to be confirmed. Registration below is demonstration only.</p>
  <div className="grid">{events.map(e=><article key={e.title} className="event-card"><span className="badge">{e.type}</span><h3>{e.title}</h3><p><strong>{e.date}</strong></p><p>{e.note}</p>{done?<p className="success-text">Demo registration noted — nothing was sent.</p>:<button className="btn btn-outline" onClick={()=>setDone(true)}>Register Interest (Demo)</button>}</article>)}</div>
  </div></section>)
}
