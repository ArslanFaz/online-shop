import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Headers from './components/Headers.jsx'
import Home from './pages/Home.jsx'
import About_us from './pages/About.jsx'
import Contacs from './pages/Contacs.jsx'
import Footer from './components/Footer.jsx'  


function App() {

  return (
    <>
    <BrowserRouter>
      <Headers/>
      <div>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/about_us" element={<About_us />}/>
          <Route path="/contacts" element={<Contacs />}/>
        </Routes>
      </div>
      <Footer/>
    </BrowserRouter>
   </>
  )
}

export default App
