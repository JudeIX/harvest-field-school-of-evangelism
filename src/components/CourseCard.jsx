import { Link } from 'react-router-dom'
import { Clock, User, ArrowRight } from 'lucide-react'
export default function CourseCard({course}){
  return (<article className="course-card"><img src={course.image} alt="" loading="lazy"/><div className="course-body">
    <span className="badge">Provisional</span><h3>{course.title}</h3><p>{course.desc}</p>
    <p className="meta"><Clock size={15}/> {course.duration}</p><p className="meta"><User size={15}/> {course.instructor}</p>
    <ul>{course.objectives.map(o=><li key={o}>{o}</li>)}</ul>
    <Link className="btn btn-outline" to="/apply">Enrol <ArrowRight size={16}/></Link></div></article>)
}
