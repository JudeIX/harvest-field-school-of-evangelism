import { Link } from 'react-router-dom'
import { PlayCircle } from 'lucide-react'
export default function PastorSection(){
  return (<section className="section pastor"><div className="container pastor-grid">
    <div className="portrait-frame">
      {/* Replace public/images/pastor-orlando.jpg with Pastor Orlando's real photo, then uncomment the img below. */}
      {/* <img src="/images/pastor-orlando.jpg" alt="Pastor Orlando" /> */}
      <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder for Pastor Orlando"><span>PO</span><p>Pastor Orlando</p><small>Photo placeholder — replace pastor-orlando.jpg</small></div>
    </div>
    <div><p className="eyebrow">Our Pastor &amp; Main Teacher</p><h2>Pastor Orlando</h2>
      <p className="lead-gold">Teaching the Word. Transforming Lives. Raising Evangelists.</p>
      <p><strong>Welcome message — placeholder:</strong> Pastor Orlando&apos;s own welcome message will be placed here once provided. No biography, qualifications or ministry achievements have been invented for this website.</p>
      <p><strong>Biography — placeholder:</strong> To be supplied by Pastor Orlando / the school.</p>
      <p><strong>Teaching ministry — placeholder:</strong> A description of Pastor Orlando&apos;s teaching ministry will be added once confirmed.</p>
      <div className="btn-row"><Link className="btn btn-gold" to="/pastor">Meet Our Pastor</Link><Link className="btn btn-outline-light" to="/media"><PlayCircle size={18}/> Watch Teachings</Link></div>
    </div></div></section>)
}
