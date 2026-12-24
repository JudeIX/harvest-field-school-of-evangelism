export default function About(){
  const values=["Biblical Authority","Prayer","Holiness","Compassion for the Lost","Servant Leadership","Excellence in Ministry"]
  return (<section className="section page"><div className="container narrow">
    <p className="eyebrow">About Us</p><h1>About the School</h1>
    <h2>Our Mission</h2><p>Placeholder — to be confirmed by the school: To equip laborers for the harvest through biblical teaching, spiritual growth and practical evangelism training.</p>
    <h2>Our Vision</h2><p>Placeholder — to be confirmed: To see evangelists and believers raised up who proclaim the gospel faithfully in their communities and to the nations.</p>
    <h2>Purpose of the School</h2><p>The Harvest Field School of Evangelism exists to train and equip people for evangelism and Christian ministry. Detailed purpose statement to be supplied and confirmed by the school leadership.</p>
    <h2>Statement of Faith</h2><p>Placeholder — the school&apos;s full statement of faith will be published here once supplied. No statement has been invented for this draft.</p>
    <h2>Core Values</h2><ul className="values-list">{values.map(v=><li key={v}>{v} <span className="badge">Provisional</span></li>)}</ul>
  </div></section>)
}
