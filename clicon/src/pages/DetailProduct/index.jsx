import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./style.css";

function DetailProduct() {
    const [data, setData] = useState({});
    const [activeImg, setActiveImg] = useState("");
    let { id } = useParams();

    useEffect(() => {
        fetch(`https://66f68256436827ced9776af5.mockapi.io/market/${id}`)
            .then(res => res.json())
            .then(dt => {
                setData(dt);
                setActiveImg(dt?.img?.[0]); // asosiy rasm
            });
    }, []);

    return (
        <div className="detail-container">

            {/* LEFT — MAIN IMAGE + THUMBNAILS */}
            <div className="left">
                <img className="main-img" src={activeImg} alt="product" />

                <div className="bottom-images">
                    {data?.img?.map((item, index) => (
                        <img
                            key={index}
                            className={`thumb ${activeImg === item ? "active" : ""}`}
                            onClick={() => setActiveImg(item)}
                            src={item}
                            alt="thumb"
                        />
                    ))}
                </div>
            </div>

            {/* RIGHT — TEXT INFO */}
            <div className="right">
                <h1 className="product-title">{data.name}</h1>

                {/* Rating */}
                <div className="rating">
                    <span className="stars">⭐ {data.rating}</span>
                    <span className="reviews">{data.inStock} </span>
                </div>

                {/* Price */}
                <div className="price-section">
                    <h2 className="new-price">${data.price}</h2>
                    <span className="discount">{data.sale}% OFF</span>
                </div>

                {/* Brand */}
                <p className="brand">Brand: <b>{data.brand}</b></p>

                {/* Buttons */}
                <div className="buttons">
                    <button className="add">ADD TO CART</button>
                    <button className="buy">BUY NOW</button>
                </div>

                {/* Description */}
                <p className="description">{data.description}</p>
            </div>
        </div>
    );
}

export default DetailProduct;
