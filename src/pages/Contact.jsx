import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
export default function Contact(){
  const [sent,setSent]=useState(false)
  return (<section className="section page"><div className="container two-col"><div><p className="eyebrow">Contact</p><h1>Contact Us</h1>
  <p><Mail/> Email: placeholder — email@example.com</p><p><Phone/> Telephone: placeholder — +44 0000 000000</p><p><MapPin/> Location: placeholder — to be confirmed</p><p>Social media links are in the footer and are placeholders until confirmed.</p></div>
  <div>{sent?<div className="success"><h2>Demonstration complete</h2><p>This contact form does not send messages yet. Nothing was sent or saved.</p></div>:
  <form className="form" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Name<input required/></label><label>Email<input required type="email"/></label><label>Message<textarea required rows="5"/></label><button className="btn btn-gold">Send Message (Demo)</button></form>}</div>
  </div></section>)
}
