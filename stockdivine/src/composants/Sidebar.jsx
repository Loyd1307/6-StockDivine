import "../styles/Sidebar.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBell, faChartLine, faCircleInfo } from '@fortawesome/free-solid-svg-icons'

import { NavLink } from "react-router";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1>StockDivine</h1>
      <p className="subtitle">Gérez votre stock en temps réel</p>
      <NavLink
        to="/dashboard" className="sidebar__link"><FontAwesomeIcon icon={faHouse} className="icon" />Tableau de bord
      </NavLink>
      <NavLink
        to="/activity" className="sidebar__link"><FontAwesomeIcon icon={faChartLine} className="icon" />Activité
      </NavLink>
    </div>
  )
}

export default Sidebar