import { Cross } from 'lucide-react'
export default function Logo(){
  return (<span className="logo" aria-label="The Harvest Field School of Evangelism">
    <span className="logo-mark"><Cross size={22} strokeWidth={2.2}/></span>
    <span className="logo-text"><strong>THE HARVEST FIELD</strong><small>SCHOOL OF EVANGELISM</small></span>
  </span>)
}
