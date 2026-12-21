import "../styles/Header.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell, faCircleInfo } from '@fortawesome/free-solid-svg-icons'

const Header = () => {
  return (
    <header>
      <div className="search-bar">
        <input type="text" placeholder="Search.."></input>
        <a href="#notifications"><FontAwesomeIcon icon={faBell} className="icon" /></a>
        <a href="#about" className="split"><FontAwesomeIcon icon={faCircleInfo} className="icon" /></a>
      </div>
    </header>
  )
}

export default Header