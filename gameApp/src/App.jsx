import { useEffect, useState } from 'react'
import './App.css'

const apiUrl = "https://localhost:44321/"

function App() {
  const [apidata, gimmeData] = useState([])

  useEffect(
    ()=>{
      fetch(apiUrl + "/game")
      .then(resp => {
        if(!resp.ok) return alert(resp.statusText)
          return resp.json()
      })
      .then(jason => gimmeData(jason))
      .catch(error => alert(error))
    },
    []
  )


  return (
    <>
      <h1>vidinyógémz</h1>
      {
        apidata.map(obj => (<span>{obj.Title}</span>))
      }
    </>
  )
}

export default App
