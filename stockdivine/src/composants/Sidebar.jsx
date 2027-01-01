import "../styles/Sidebar.scss"
import { House, ChartLine } from "lucide-react";

import { NavLink } from "react-router";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1>StockDivine</h1>
      <p className="subtitle">Gérez votre stock en temps réel</p>
      <NavLink
        to="/dashboard" className="sidebar__link"><House size={25} className="icon" />Tableau de bord
      </NavLink>
      <NavLink
        to="/activity" className="sidebar__link"><ChartLine size={25} className="icon" />Activité
      </NavLink>
    </div>
  )
}

export default Sidebar