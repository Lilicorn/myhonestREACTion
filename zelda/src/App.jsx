import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import ZeldaCard from './zeldacard'

// a public mappa tartalma a webszerver gyokerebe kerul



function App() {

  const [data, setData] = useState([]);
  
  useEffect(
    () => {
      fetch('zelda.json')
        .then(resp => {
          if (!resp.ok) 
            throw new Error(resp.statusText.toLowerCase());
          return resp.json();
        }
          ,
          error => console.error(error)
        )
        .then(json => setData(json))
        .catch(err => console.error('catch', err));
    },
    []
  )

  return (
    <>
        {
          data.map((d, ix) => {
          console.log(d)
          return (<ZeldaCard character={d} key={ix}/>)
          })
          
        }

    </>
  )
}

export default App
