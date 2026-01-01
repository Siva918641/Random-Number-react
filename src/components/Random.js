import React, {useState} from "react"

function RandomNumber(){
    var [count, setCount] = useState(0)

    function Generate()
    {
        setCount(count +Math.floor(Math.random()*100)+1)
    }

    return (
        <>
        <h1>{count}</h1>
        <button onClick={Generate}>Generate</button>
        </>
    )
}

export default RandomNumber