import { Link } from 'react-router-dom'
import '../App.css'

function Headers() {


  return (
    <>
    <div className="header">
        <div className="logo">
         <Link href="">wasd</Link>
        </div>
        <div className="header2">
            <Link to=" " > каталог</Link>
            <Link  to="/about_us" >о наc</Link>
            <Link  to="/contacts" >конткаты</Link>
        </div>
    </div>
    </>
  )
}

export default Headers
