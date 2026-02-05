import React from "react";

interface Props {
  ProductName: string;
  price: number;
  stock: number;
  image: string; 

}

function Counter({ ProductName, price, stock, image  }: Props) {
    const[quantity, setQuantity]= React.useState(0);

    const increment=() =>{
        if(quantity <stock) setQuantity(quantity +1);
    }

    const decrement =() =>{
        if(quantity > 0 ) setQuantity(quantity -1);
    }

    const totalprice= quantity * price;
  return (
    <div className="counter-box">
        <img src={image} alt={ProductName} className="product-image" />
        <h1>{ProductName}</h1>
        <h2>price: {price}</h2>

    <div style={{margin: "15px 0"}}>
        <button onClick={decrement} disabled={quantity ===0}>-</button>
        <span style={{margin: "0 10px"}}>{quantity}</span>
        <button onClick={increment} disabled={quantity=== stock}>+</button>
    </div>

    <p>Total: {totalprice}</p>
    {quantity === stock && <p style={{ color: "red" }}>Max stock reached</p>}

    </div>
  );
}

export default Counter;
