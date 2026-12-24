import CourseCard from '../components/CourseCard.jsx'
import { courses } from '../data/content.js'
export default function Courses(){ return (<section className="section page cream"><div className="container"><p className="eyebrow">Courses</p><h1>Courses &amp; Training</h1><p className="section-intro">All courses, durations and prices on this page are <strong>provisional</strong> until confirmed by the school. No prices are published yet.</p><div className="grid">{courses.map(c=><CourseCard key={c.slug} course={c}/>)}</div></div></section>) }
