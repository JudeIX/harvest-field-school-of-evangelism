import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
const links=[["/","Home"],["/about","About Us"],["/pastor","Our Pastor"],["/courses","Courses"],["/admissions","Admissions"],["/media","Media"],["/events","Events"],["/contact","Contact"]]
export default function Navbar(){
  const [open,setOpen]=useState(false)
  return (<header className="nav-wrap"><nav className="nav container" aria-label="Main navigation">
    <Link to="/" onClick={()=>setOpen(false)}><Logo/></Link>
    <button className="nav-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    <div className={"nav-links"+(open?" open":"")}>
      {links.map(([to,label])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>isActive?"active":""}>{label}</NavLink>)}
      <Link className="btn btn-gold btn-small" to="/apply" onClick={()=>setOpen(false)}>Apply Now</Link>
    </div></nav></header>)
}
