import './App.css'
import { NavLink } from "react-router";
import { useEffect, useState } from 'react';
import Icon from './icon'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
library.add(fas)

function App() {

  const [brawlerlist, setData] = useState([])
  const [searchquery, setSearch] = useState('')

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

  useEffect(
    () => { },
    [searchquery]
  )

  return (
    <>
      <aside style={{ margin: " 20px 30px" }}>
        <NavLink className="back-button" to="/"> &lt; </NavLink>

        <h1 style={{ display: "inline-block" }}>BRAWLERS <span style={{color: "lightblue"}}>{brawlerlist.length} / 111</span></h1>
        <div>
        <FontAwesomeIcon className='searchicon' icon="fa-solid fa-magnifying-glass" />
        <input
          type='search'
          value={searchquery}
          placeholder='SEARCH'
          onInput={event => setSearch(event.target.value)}
          /></div>
      </aside>
      <main>
        {
          brawlerlist
            .filter(b => b.Name.toLowerCase().includes(searchquery.toLowerCase()))
            .map(b => (
              <NavLink key={b.ID} state={{ brawler: b }} to={`brawler/${b.ID}`}>
                <Icon key={b.ID} brawler={b} />
              </NavLink>
            ))
        }

      </main>
    </>
  )
}

export default App
