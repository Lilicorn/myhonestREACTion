
import './App.css'
import Shipelement from './ship.jsx'

// ap()-on beluli fetch-het kell asszem + az allapotfigyelshez
import { useState, useEffect } from 'react'




// a json-t kint erdemes lefetchelni
// kulonben minden app inicializalasnakól fetchelne iiuc => not needed

function App() { // minden komponens egy fuggveny (regi projektekbe ostalyok votlak de mostmar fugv)


  // const [valtozo, otValoztatoFuggvenyNeve] = useState("defaultErtek")
  const [search, setSearch] = useState(''); // = allapotvaltozo
  // itt pl '' = default, eppensegeli allapot
  let [isDisabled, setWhetherItsDisabled] =  useState(true); // itt pl true = default, eppensegeli allapot

  const [shipList, setData] = useState([]) // tipusnak megfelelot erdemes megadni
  // mert akk automatan mukszik


  useEffect( // <- callback!! mellekhatAS ADOTT allapotvALTOzo lefutasakor
  () => {
    let valid = search.trim().length >= 3
    setWhetherItsDisabled(!valid) // ez megcisnalja helyettunk (hogy?????)
                                  // if(valid) isDisabled = false; else isDisabled = true;
  }, // fuss le lécci:
  [search] // ha az itteni adott valtozok (listaja!) megvaltozott 
  // igen tobb is lehet, pl a fetch-es valtozod esetleg
) 
useEffect(
  () => console.log('mindig') 
  // minden állapotváltozó nevében lefut 
  // ÉS minden valtoztatasnal
)
useEffect(
  () => { // nem lehet ASYNC
    console.log('init?')
    fetch('https://ng210.github.io/static-api/cruiseships/cruiseships.json')
    .then(r => r.json())
    .then(json => setData(json))
  },  
  [] // minden allapotvaltozo neveben lefut
) // DE csak beotlteskor / inicializalasjor fut le,



  // () = HTML {} = JS
  //KOTELEZO BEKERITENI!!!!!!!!!!!!!!!!!!!!!
  return ( // return = rendering / megjelenites / this.shadowroot.innerhtml
    // <> és </> == névtelen wrapper / felsorendu tag (KOTELEZO!!! és el is lehet nevezni as seen in ship.jsx (ajanlott))
    <>
      <h1>Cruise Ships</h1>
      <input type="search" placeholder='keresés' 
      value={search} // tehat a js figyeli mi van beirva??
      onInput={function (event) {setSearch(event.target.value)}} // ez az input valu-ja szep magyar kifejezessel (?)
      /> 
      <button onClick={()=> searchforshit()} disabled={isDisabled}>search!</button>
      <main> 
        { // javascript kod jon
          shipList.map( // fuggveny zarojele cska hogy konnyu legyne kovetni
            (ship, idx) => ( // html kod jon
            <Shipelement key={idx // es itt ugye ezt  a js-bol szedjuk ki tehat {} = js kod jon
              }  
              data={ship}/>
              // html zarotag-nelkuli dolgok (pl img, input) mostantil kapnak egy /> vegzoldest (xaml-hoz hasonloan)
          )
          ) // key nem kotelezo attributum, 
          // a data viszont most igen mert atadjuk a komponensnek az objektumot
          // a key ugye maganal a komponensnek ad egy indexet tudod
          // a data pedig egy custom attributum amit mi cisnaltunk, ertelme az hogy a komponens tuti azt az objektumot irassa ki
        }
      </main>
    </>
  )
}

export default App
