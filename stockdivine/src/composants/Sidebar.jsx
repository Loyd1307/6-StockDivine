import "../styles/Sidebar.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBell, faChartLine, faCircleInfo } from '@fortawesome/free-solid-svg-icons'

const Sidebar = () => {
  return (
    <header>
      <div className="sidebar">
        <h1>StockDivine</h1>
        <a href="#dashboard"><FontAwesomeIcon icon={faHouse} className="icon" />Tableau de bord</a>
        <a href="#activity"><FontAwesomeIcon icon={faChartLine} className="icon" />Activité</a>
        <a href="#notifications"><FontAwesomeIcon icon={faBell} className="icon" />Notifications</a>
        <a href="#about" className="split"><FontAwesomeIcon icon={faCircleInfo} className="icon" />Help</a>
      </div>
    </header>
  )
}

export default Sidebar