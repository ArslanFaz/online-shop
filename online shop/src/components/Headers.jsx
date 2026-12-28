import { Link } from 'react-router-dom'
import '../App.css'

function Headers({count }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">wasd</Link>
        
        <nav className="nav">
          <Link to="/">Каталог</Link>
          <Link to="/about_us">О нас</Link>
          <Link to="/contacts">Контакты</Link>
          <Link to="/basket">Корзина ({count})</Link>
        </nav>
      </div>
    </header>
  )
}

export default Headers
