
import { useEffect, useState } from 'react';
import './style.css'
import stark from '../../assets/stark.png'
import { useNavigate } from 'react-router-dom';


function Home() {

    const [data, setData] = useState([])

    let navigate = useNavigate()

    useEffect(() => {
        async function get() {
            let response = await fetch('https://66f68256436827ced9776af5.mockapi.io/market')
            let data = await response.json()

            setData(data)
        }
        get()
    }, [])


    return (
        <div className='box container' >

            {
                data.map((item) => {

                 
                    
                    return (
                        <div onClick={()=>navigate(`detail/${item.id}`)} key={item.id} className="boxs">
                            <img className="product-img" src={item.img[0]} alt="" />
                            <img className="rating" src={stark} alt="" />
                            <p className="title">{item.name}</p>
                            <p className="price">{item.price}$</p>
                        </div>
                    )
                })
            }
        </div>
    );
}

export default Home;