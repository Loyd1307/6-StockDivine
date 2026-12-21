import "../styles/Header.scss"

const Header = () => {
  return (
    <header>
      <h1>StockDivine</h1>
      <div className="topnav">
        <a href="#home">Home</a>
        <a href="#news">News</a>
        <a href="#contact">Contact</a>
        <a href="#about" className="split">Help</a>
        <input type="text" placeholder="Search.."></input>
      </div>
    </header>
  )
}

export default Header