import { Link } from 'react-router-dom'
import { faqs } from '../data/content.js'
export default function Admissions(){ return (<section className="section page"><div className="container narrow">
  <p className="eyebrow">Admissions</p><h1>Admissions</h1>
  <h2>Application Process</h2><ol><li>Read about the school and the courses.</li><li>Complete the application form (demonstration form on the Apply page).</li><li>The school reviews your application — process to be confirmed.</li><li>Confirmed applicants receive enrolment information — details to be confirmed.</li></ol>
  <h2>Entry Requirements</h2><p>Provisional / placeholder: Entry requirements have not yet been confirmed by the school and will be published here.</p>
  <p><Link className="btn btn-gold" to="/apply">Go to Application Form</Link></p>
  <h2>Frequently Asked Questions</h2>{faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
</div></section>) }
