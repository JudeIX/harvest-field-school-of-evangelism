import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Pastor from './pages/Pastor.jsx'
import Courses from './pages/Courses.jsx'
import Admissions from './pages/Admissions.jsx'
import Apply from './pages/Apply.jsx'
import Media from './pages/Media.jsx'
import Events from './pages/Events.jsx'
import Contact from './pages/Contact.jsx'
import Portal from './pages/Portal.jsx'
import NotFound from './pages/NotFound.jsx'
// HashRouter is used deliberately so page refreshes and direct links
// work reliably on GitHub Pages without server rewrites.
export default function App(){
  return (<HashRouter><Navbar/><main>
    <Routes>
      <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/pastor" element={<Pastor/>}/>
      <Route path="/courses" element={<Courses/>}/><Route path="/admissions" element={<Admissions/>}/><Route path="/apply" element={<Apply/>}/>
      <Route path="/media" element={<Media/>}/><Route path="/events" element={<Events/>}/><Route path="/contact" element={<Contact/>}/>
      <Route path="/portal" element={<Portal/>}/><Route path="*" element={<NotFound/>}/>
    </Routes></main><Footer/></HashRouter>)
}
