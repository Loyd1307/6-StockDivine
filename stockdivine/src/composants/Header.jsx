import "../styles/Header.scss"
import { Bell, Info } from "lucide-react";

const Header = () => {
  return (
    <header>
      <div className="search-bar">
        <input type="text" placeholder="Search.."></input>
        <a href="#notifications"><Bell size={25} className="icon" /></a>
        <a href="#about" className="split"><Info size={25} className="icon" /></a>
      </div>
    </header>
  )
}

export default Header