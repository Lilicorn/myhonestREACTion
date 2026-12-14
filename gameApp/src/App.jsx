import { useEffect, useState } from 'react'
import './App.css'
import Videogame from './videogame'
import RowEdit from './rowweditor'

const apiUrl = "https://localhost:44321/api"

function App() {
  const [apidata, gimmeData] = useState([])

  useEffect(
    ()=>{
      fetch(apiUrl + "/Game")
      .then(resp => {
        if(!resp.ok) return alert(resp.statusText)
          return resp.json()
      })
      .then(jason => gimmeData(jason))
      .catch(error => alert(error))
    },
    []
  )

  function onupdate(id, obj){
    console.log(id, obj)
  }
  function ondelete(id, obj){
    console.log(id, obj)
  }

  return (
    <>
      <h1>vidinyógémz</h1>
      <main>
      {
        apidata.map((obj, key) => (
        
        <RowEdit key={key} data={obj} onUpdate={onupdate} ondelete={ondelete}/>
          )
          )
      }
      </main>
    </>
  )
}

export default App
