import "../styles/Header.scss"
import { Bell, Info } from "lucide-react";

const Header = () => {
  return (
    <header>
      <div className="search-bar">
        <input type="text" placeholder="Search.." aria-label="Rechercher" />
        <a href="#notifications"><Bell size={25} className="icon" aria-label="Accéder au tableau de bord" /></a>
        <a href="#about" className="split"><Info size={25} className="icon" aria-label="À propos" /></a>
      </div>
    </header>
  )
}

export default Header