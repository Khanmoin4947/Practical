import { useState } from "react";

function Counter(){

    const [number, setCount]=useState(0)

    function increment(){
        setCount(number+1)
    }
    
    return(
        <div>
            <p>count:{number}</p>
            <button onClick={increment}>Count</button>
        </div>
    );

}

export default Counter