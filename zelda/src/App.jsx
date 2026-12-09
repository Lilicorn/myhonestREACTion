import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import ZeldaCard from './zeldacard' // fgv nev



// a public mappa tartalma a webszerver gyokerebe kerul

function App() {

  const [data, setData] = useState([]);
  const [searchvalue, newSearchValue] = useState('');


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
  useEffect(
    () => {

    },
    [searchvalue]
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
      <form>
        <label htmlFor='search'></label>
        <input type='search' name='search' id='search' 
        value={searchvalue} 
        onInput={event => newSearchValue(event.target.value)}/>
      </form>
      <main>
        {


          data
          .filter(d => d.name.toLowerCase().includes(searchvalue.toLowerCase()))
          .map((d, ix) => {
            //console.log(d)
            return (<ZeldaCard character={d} key={ix} />)
          })

        }
      </main>
    </>
  )
}

export default App
