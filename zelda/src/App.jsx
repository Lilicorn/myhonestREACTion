import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import ZeldaCard from './zeldacard' // fgv nev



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

  /*
  const arr1 = [1, "kis jani"]
  console.log(arr1[0], arr1[1])
  const [id1, name1] = arr1
  console.log(id1, name1)

  const obj1 = {id2:1, name2:"kiss jani"}
  console.log(obj1.id, obj1.name)
  const {id2, name2} = obj1
  console.log(id2, name2)
  */

  return (
    <>
    <main>
        {
          data.map((d, ix) => {
          //console.log(d)
          return (<ZeldaCard character={d} key={ix}/>)
          })
          
        }
</main>
    </>
  )
}

export default App
