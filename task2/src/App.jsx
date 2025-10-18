import React,{ useState, useEffect } from 'react'
import './App.css'

function App() {
  let[state,newstate]=useState([])

     function hm(){

       fetch("https://dummyjson.com/quotes")
       .then((response)=>response.json())
       .then((data)=>newstate(data.quotes.slice(0,10)))}

   useEffect(()=>{
    hm()
   },[]) 
    return(<div>
        {state.map((a)=>(<h1 key={a.id}>{a.quote}  , {a.author}</h1>))}

          </div>
    )
}

export default App
