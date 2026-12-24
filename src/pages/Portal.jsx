import { LayoutDashboard, BookOpen, ClipboardList, Award, BarChart3, Video, Lock } from 'lucide-react'
const features=[[LayoutDashboard,"Student Dashboard"],[BookOpen,"Course Enrolment"],[Video,"Video Lessons"],[ClipboardList,"Assignments & Quizzes"],[BarChart3,"Progress Tracking"],[Award,"Certificates"]]
export default function Portal(){ return (<section className="section page"><div className="container"><p className="eyebrow">Future Development</p><h1>Student Portal — Coming Later</h1>
  <div className="demo-banner"><Lock size={18}/> Demonstration design only. There is no login, database, or student record system in this GitHub Pages version. A secure backend service will be required before any real student portal can go live.</div>
  <div className="three">{features.map(([Icon,label])=><div key={label} className="value-card"><Icon/><h3>{label}</h3><p>Planned feature — not yet functional.</p></div>)}</div>
  <h2 className="mt">Planned architecture</h2><p>React front-end (this site) + a secure backend API + a database + authenticated video hosting. Teacher and administrator dashboards would be built as separate, permission-controlled views in that future system.</p>
</div></section>) }
