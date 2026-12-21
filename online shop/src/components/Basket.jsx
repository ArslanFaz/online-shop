import '../App.css'

function Basket() {

    return(
    <>
    <div className="basket">
        <div className="items">  
        <h5>Корзина</h5>  
      </div>  

      <div className='basketCard'>

        <div>
        <p>RDR2</p>
        <img src="https://i.playground.ru/e/HBGmxIGjXn0DoBT1ujqOlA.jpeg" alt="" />
        </div>
        
        <button>Удалить</button>
      </div>



    </div>
    </>
    )
}

export default Basket