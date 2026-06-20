import { useEffect } from "react";

function UseEffect() {

    useEffect(() =>  {
        console.log("Page Loaded !");
        
    },[]);

    return <h1>Hello</h1>
}

export default UseEffect;