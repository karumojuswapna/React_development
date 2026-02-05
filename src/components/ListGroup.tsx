    // import { Fragment } from "react/jsx-runtime";
    import { useState } from "react";

    interface props {
        items: string[];
        heading : string;
    }

    function ListGroup({items, heading}: props) {  
    const [selecetedIndex, setSelectedIndex] = useState(-1);
    //   items = [];

    //   const getMessage= () =>{
    //      return items.length ===0? <p>Elements not found</p>: null; 
    //   }

    //   const message= items.length ===0? <p>Elements not found</p>: null; //method 1
    //   if(items.length === 0){
    //     return (
    //     <>
    //     <h1>List Items</h1>
        {items.length ===0? <p>Elements not found</p>: null}
        // {items.length ===0 && <p>Elements not found</p>}
        // {/* {getMessage()} */}
        // {/* {message} //method 1 connection*/}
        // </>
        // );

    //   }
    return (
        //it is one way
        // <Fragment>
        <>
        <ul className="list-group">
        <h1> React Class</h1>
        {items.map((item, index) => <li className={selecetedIndex === index 
        ? "list-group-item active"
        : "list-group-item" }
        key={item} onClick={() => {setSelectedIndex(index)}}> {item}</li> )}
        </ul>
        </>
        // </Fragment>
    );
    }

    export default ListGroup;
