import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'
import Logo from './Logo.jsx'
export default function Footer(){
  return (<footer className="footer"><div className="container footer-grid">
    <div><Logo/><p className="footer-tag">Equipping Laborers for the Harvest.</p><p className="placeholder-note">Contact details below are placeholders until confirmed by the school.</p></div>
    <div><h4>Explore</h4><Link to="/about">About Us</Link><Link to="/courses">Courses</Link><Link to="/admissions">Admissions</Link><Link to="/events">Events</Link></div>
    <div><h4>Contact (placeholder)</h4><p><Mail size={16}/> email@example.com</p><p><Phone size={16}/> +44 0000 000000</p><p><MapPin size={16}/> Location to be confirmed</p></div>
    <div><h4>Follow (placeholder links)</h4><p className="socials"><a href="#" aria-label="Facebook placeholder"><Facebook/></a><a href="#" aria-label="Instagram placeholder"><Instagram/></a><a href="#" aria-label="YouTube placeholder"><Youtube/></a></p><p>“The harvest truly is plentiful, but the laborers are few.” — Matthew 9:37</p></div>
  </div><div className="footer-base container">© {new Date().getFullYear()} The Harvest Field School of Evangelism. All rights reserved.</div></footer>)
}
