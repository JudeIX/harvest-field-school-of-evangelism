import { Link } from 'react-router-dom'
import { BookOpen, Flame, Users, ArrowRight } from 'lucide-react'
import PastorSection from '../components/PastorSection.jsx'
import CourseCard from '../components/CourseCard.jsx'
import { courses } from '../data/content.js'
export default function Home(){
  return (<>
    <section className="hero"><div className="container hero-inner">
      <p className="eyebrow gold">The Harvest Field</p>
      <h1>THE HARVEST FIELD<br/>SCHOOL OF EVANGELISM</h1>
      <p className="hero-sub">Equipping Laborers for the Harvest</p>
      <p className="hero-line">Biblical teaching. Spiritual growth. Practical evangelism.</p>
      <div className="btn-row center"><Link className="btn btn-gold" to="/apply">Apply Now</Link><Link className="btn btn-outline-light" to="/courses">Explore Our Courses</Link></div>
      <blockquote>“The harvest truly is plentiful, but the laborers are few.” <span>— Matthew 9:37</span></blockquote>
    </div></section>
    <section className="section"><div className="container three">
      <div className="value-card"><BookOpen/><h3>Biblical Teaching</h3><p>Faithful teaching of the Word of God as the foundation for life and ministry.</p></div>
      <div className="value-card"><Flame/><h3>Spiritual Growth</h3><p>Helping believers grow in prayer, character and maturity in Christ.</p></div>
      <div className="value-card"><Users/><h3>Practical Evangelism</h3><p>Hands-on training to share the gospel with confidence and compassion.</p></div>
    </div></section>
    <PastorSection/>
    <section className="section cream"><div className="container"><p className="eyebrow">Courses &amp; Training</p><h2>Proposed Courses</h2><p className="section-intro">These courses are provisional. Durations, instructors and enrolment details will be confirmed by the school.</p>
      <div className="grid">{courses.slice(0,6).map(c=><CourseCard key={c.slug} course={c}/>)}</div>
      <p className="center mt"><Link className="btn btn-navy" to="/courses">View All Courses <ArrowRight size={16}/></Link></p></div></section>
    <section className="section cta"><div className="container center"><h2>Ready to be equipped for the harvest?</h2><p>Start with the admissions page to see the application process.</p><Link className="btn btn-gold" to="/admissions">Start Your Application</Link></div></section>
  </>)
}
