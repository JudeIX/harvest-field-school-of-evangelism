import { useState } from 'react'
export default function Apply(){
  const [sent,setSent]=useState(false)
  return (<section className="section page"><div className="container narrow"><p className="eyebrow">Apply Now</p><h1>Student Application</h1>
  <div className="demo-banner">Demonstration only: this form does not send or store any information yet. A secure application system will be added when the school confirms how applications should be received.</div>
  {sent ? <div className="success"><h2>Thank you — demonstration complete</h2><p>In the live system, your application would be sent to the school here. Nothing was sent or saved from this demonstration.</p></div> :
  <form onSubmit={e=>{e.preventDefault();setSent(true)}} className="form">
    <label>Full name<input required autoComplete="name"/></label>
    <label>Email address<input required type="email" autoComplete="email"/></label>
    <label>Telephone<input type="tel" autoComplete="tel"/></label>
    <label>Course you are interested in (provisional list)<select defaultValue=""><option value="" disabled>Select a course</option><option>Foundations of Christianity</option><option>Biblical Studies</option><option>Personal Evangelism</option><option>Discipleship and Spiritual Growth</option><option>Christian Leadership</option><option>Prayer and Intercession</option><option>Apologetics</option><option>Missions and Outreach</option><option>Preaching and Teaching</option></select></label>
    <label>Tell us about yourself<textarea rows="5"/></label>
    <button className="btn btn-gold" type="submit">Submit Application (Demo)</button>
  </form>}</div></section>)
}
