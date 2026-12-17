import './App.css'
import { NavLink } from "react-router";
import { useEffect, useState } from 'react';


function App() {
  
  const [brawlerlist, setData] = useState([])

  useEffect(
    () => {
      fetch('/brawler.json')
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
    <h1>szia</h1>
    <main>
      {
        brawlerlist.map(b => (
        <NavLink key={b.ID} state={{brawler : b}} to={`brawler/${b.ID}`}>
      <div className='icon-main'>
        <div className='icon'>

        </div>
        <p>{b.Name}</p>
          
      </div>
      </NavLink>
      ))
      }
      
    </main>
    </>
  )
}

export default App
