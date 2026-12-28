import '../App.css'

function Basket({card, deletecard}) {

    return(
    <>
    <div className="basket">
        <div className="items">  
        <h5>Корзина</h5>  
      </div>  

 
      {card.map ((game, index) => (
  <div className='basketCard' key={index}>
        <div>
        <p>Игра:{game.game}</p>
        <img src={game.photo} alt="" />
        </div>
        
        <button onClick={() => deletecard(index)}>Удалить</button>
      </div>))}


    </div>
    </>
    )
}

export default Basket