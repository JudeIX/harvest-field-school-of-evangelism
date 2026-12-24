import { PlayCircle, Download, Radio, Youtube } from 'lucide-react'
export default function Media(){ return (<section className="section page"><div className="container"><p className="eyebrow">Media Centre</p><h1>Media Centre</h1><p className="section-intro">Sermons, teachings and study materials will appear here once supplied. Links below are placeholders.</p>
  <div className="three">
    <div className="value-card"><PlayCircle/><h3>Sermons &amp; Video Teachings</h3><p>Placeholder — no videos have been supplied yet.</p></div>
    <div className="value-card"><Youtube/><h3>YouTube</h3><p>Placeholder — the school&apos;s YouTube channel link will be added once confirmed. Pastor teachings can be embedded here.</p></div>
    <div className="value-card"><Radio/><h3>Livestream</h3><p>Placeholder — livestream schedule and link to be confirmed.</p></div>
    <div className="value-card"><Download/><h3>Study Materials</h3><p>Placeholder — downloadable study materials will be added once supplied.</p></div>
  </div></div></section>) }
