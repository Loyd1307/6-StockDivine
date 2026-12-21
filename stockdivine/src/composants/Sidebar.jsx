import "../styles/Sidebar.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBell, faChartLine, faCircleInfo } from '@fortawesome/free-solid-svg-icons'

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1>StockDivine</h1>
      <p className="subtitle">Gérez votre stock en temps réel</p>
      <a href="#dashboard"><FontAwesomeIcon icon={faHouse} className="icon" />Tableau de bord</a>
      <a href="#activity"><FontAwesomeIcon icon={faChartLine} className="icon" />Activité</a>
      <a href="#notifications"><FontAwesomeIcon icon={faBell} className="icon" />Notifications</a>
      <a href="#about" className="split"><FontAwesomeIcon icon={faCircleInfo} className="icon" />Aide</a>
    </div>
  )
}

export default Sidebar