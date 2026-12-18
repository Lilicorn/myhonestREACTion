import './App.css'
import { NavLink } from "react-router";
import { useEffect, useState } from 'react';
import Icon from './icon'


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
    <h1 style={{margin: " 20px 30px"}}>brawlers added: {brawlerlist.length} / 111</h1>
    <main>
      {
        brawlerlist.map(b => (
        <NavLink key={b.ID} state={{brawler : b}} to={`brawler/${b.ID}`}>
      <Icon key = {b.ID} brawler = {b}/>
      </NavLink>
      ))
      }
      
    </main>
    </>
  )
}

export default App
