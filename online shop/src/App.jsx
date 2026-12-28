import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Headers from './components/Headers.jsx'
import Home from './pages/Home.jsx'
import About_us from './pages/About.jsx'
import Contacs from './pages/Contacs.jsx'
import Footer from './components/Footer.jsx'  
import Basket from './components/Basket.jsx'  



function App() {

const [card, setCard] = useState([]);
function addToCard(product) {
  setCard([...card, product])
}

function deletecard(index) {
  setCard(card.filter((_, i) => i !== index))
}

  return (
    <>
    <BrowserRouter>
      <Headers count={card.length}/>
      <div>
        <Routes>
          <Route path="/" element={<Home addToCard={addToCard}/>}/>
          <Route path="/about_us" element={<About_us />}/>
          <Route path="/contacts" element={<Contacs />}/>
          <Route path="/basket" element={<Basket card={card} deletecard={deletecard}/>}/>
        </Routes>
      </div>
      <Footer/>
    </BrowserRouter>
   </>
  )
}

export default App
