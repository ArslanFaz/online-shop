import { Link } from 'react-router-dom'
import '../App.css'

function Headers() {


  return (
    <>
    <div className="header">
        <div className="logo">
         <Link href="" style={{color:'white'}}>wasd</Link>
        </div>
        <div className="header2">
            <Link to=" "  style={{color:'white'}}> каталог</Link>
            <Link  to="/about_us" style={{color:'white'}}>о наc</Link>
            <Link  to="/contacts" style={{color:'white'}}>конткаты</Link>
            <Link  to="/basket" style={{color:'white'}}>корзина</Link>            
        </div>
    </div>
    </>
  )
}

export default Headers
