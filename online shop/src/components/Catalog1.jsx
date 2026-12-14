import '../App.css'
import Baner from './Baner.jsx'
const games = [
    { id: 1, game: "GTA 5", rating: "5.0", price: 17, photo: "https://avatars.mds.yandex.net/get-mpic/20265645/2a0000019dbb314aebd51c5f66feb7054e83/orig"},
    { id: 2, game: "GTA 6 ULTIMATE", rating: "4.3", price: 120, photo:"https://upload.wikimedia.org/wikipedia/ru/c/cd/%D0%9E%D0%B1%D0%BB%D0%BE%D0%B6%D0%BA%D0%B0_Grand_Theft_Auto_VI.png?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original"},
    { id: 3, game: "FC26", rating: "4.0", price: 29, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQeyMWPIxd1srJuKE5n_Y1mplBLWNXZqok81_TH1oThQ&s=10"},
    { id: 4, game: "F27", rating: "4.6", price: 59, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQReH_mDCUQAdNNtUM4zFpCRmDeInuB9-ggZWxMZtkWxQ&s"},
    { id: 5, game: "Mortal Kombat X", rating: "4.7", price: 7, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfN2BL92nxIOrRR19WV-qZGCHJ1AtR_l4pf144cwvFDQ&s=10"},
    { id: 6, game: "Spider Man", rating: "4.5", price: 30, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpfMkWec7ss8F6Od9uE7bHh3fw3iA9_Y9UySPb0i9-AVOnSFjElVl2nX1W&s=10"},
    { id: 7, game: "The Forest", rating: "4.8", price: 5, photo: "https://image.api.playstation.com/cdn/EP0238/CUSA12398_00/QABZIx8Ubf69EcsYvaiC1Zx0PPON7XvG.png"},
    { id: 8, game: "Прайм статус cs2", rating: "5.0", price: 13, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhS-WLhhaqsfJJF83rm-iEnaLr0pyzD4vTH6-ZteyLWblPFu7pZJdrn4w&s=10"},
    { id: 9, game: "RDR2", rating: "4.9", price: 30, photo: "https://i.playground.ru/e/HBGmxIGjXn0DoBT1ujqOlA.jpeg"},
]

function Catalog () {

    return (
            <div className="catalog">
                   <Baner/>
            <h2 >Каталог</h2>
                <div className="games">
        

                    {games.map ((game) => (
                        <div className="card" id='catalog'>

                            <h3>{game.game}</h3>
                            <img src={game.photo} alt="" />
                            <div className='priceandrating'>
                                <p>{game.price}$</p>

                                <div className="star">
                                    <p>{game.rating}</p> 
                                    <img src="https://img.icons8.ru/stickers/1200/star--v2.jpg" alt="" />
                                </div>

                                
                                    <button>В корзину</button>
                         
                            </div>  

                        </div>
                    ))}

                </div>
            </div>
    );
}

export default Catalog