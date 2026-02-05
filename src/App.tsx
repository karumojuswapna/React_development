import React from "react";
import Counter from "./components/counter"; 
import "./index.css";

function App() {
  return (
    <div>
      <h1>Shopping Cart</h1>
      <div className="app-container">
        <Counter
          ProductName="Headphones"
          price={1999}
          stock={5}
          image="https://m.media-amazon.com/images/I/61FvoVoi8KL._AC_SL1500_.jpg"
        />
        <Counter
          ProductName="Wireless Mouse"
          price={499}
          stock={10}
          image="https://tse2.mm.bing.net/th/id/OIP.0-KIptBohQtxzXbKAKqUFAHaFM?pid=Api&P=0&h=180"
        />
        <Counter
          ProductName="Keyboard"
          price={799}
          stock={8}
          image="https://images-cdn.ubuy.co.in/637f63e3ffd7b903003a8ec0-redragon-k605-alien-giant-mechanical.jpg"
        />
      </div>
    </div>
  );
}

export default App;
