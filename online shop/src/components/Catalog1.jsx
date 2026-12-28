import '../App.css'
import Baner from './Baner.jsx'
const games = [
    { id: 1, game: "GTA 5", rating: "5.0", price: 17, photo: "https://avatars.mds.yandex.net/get-mpic/20265645/2a0000019dbb314aebd51c5f66feb7054e83/orig"},
    { id: 2, game: "GTA 6 ULTIMATE", rating: "4.3", price: 120, photo:"https://avatars.mds.yandex.net/i?id=53db785d7cf20b9fe93f5fe99cab96a165be1b02-9066083-images-thumbs&n=13"},
    { id: 3, game: "FC26", rating: "4.0", price: 29, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQeyMWPIxd1srJuKE5n_Y1mplBLWNXZqok81_TH1oThQ&s=10"},
    { id: 4, game: "F27", rating: "4.6", price: 59, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQReH_mDCUQAdNNtUM4zFpCRmDeInuB9-ggZWxMZtkWxQ&s"},
    { id: 5, game: "Mortal Kombat X", rating: "4.7", price: 7, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfN2BL92nxIOrRR19WV-qZGCHJ1AtR_l4pf144cwvFDQ&s=10"},
    { id: 6, game: "Spider Man", rating: "4.5", price: 30, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpfMkWec7ss8F6Od9uE7bHh3fw3iA9_Y9UySPb0i9-AVOnSFjElVl2nX1W&s=10"},
    { id: 7, game: "The Forest", rating: "4.8", price: 5, photo: "https://image.api.playstation.com/cdn/EP0238/CUSA12398_00/QABZIx8Ubf69EcsYvaiC1Zx0PPON7XvG.png"},
    { id: 8, game: "Прайм статус cs2", rating: "5.0", price: 13, photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhS-WLhhaqsfJJF83rm-iEnaLr0pyzD4vTH6-ZteyLWblPFu7pZJdrn4w&s=10"},
    { id: 9, game: "RDR2", rating: "4.9", price: 30, photo: "https://i.playground.ru/e/HBGmxIGjXn0DoBT1ujqOlA.jpeg"},
]

function Catalog ({addToCard}) {

    return (
            <div className="catalog">
                   <Baner/>
            {/* Ссылка с баннера ведёт к общему заголовку каталога. */}
            <h2 id="catalog">Каталог</h2>
                <div className="games">
        

                    {games.map ((game) => (
                        /* По id React различает карточки игр. */
                        <div className="card" key={game.id}>

                            <h3>{game.game}</h3>
                            {/* Стили обложки не должны менять размер звезды. */}
                            <img className="cover" src={game.photo} alt="" />
                            <div className='priceandrating'>
                                <p>{game.price}$</p>

                                <div className="star">
                                    <p>{game.rating}</p> 
                                    <img src="https://img.icons8.ru/stickers/1200/star--v2.jpg" alt="" />
                                </div>

                                
                                    <button onClick={() => addToCard(game)}>В корзину</button>
                         
                            </div>  

                        </div>
                    ))}

                </div>
            </div>
    );
}

export default Catalog
