
import './App.css'
import Shipelement from './ship.jsx'




// a json-t kint erdemes lefetchelni
// kulonben minden app inicializalasnakól fetchelne iiuc => not needed
const json = await fetch('https://ng210.github.io/static-api/cruiseships/cruiseships.json').then(r => r.json())

function App() { // minden komponens egy fuggveny (regi projektekbe ostalyok votlak de mostmar fugv)

  // () = HTML {} = JS
  //KOTELEZO BEKERITENI!!!!!!!!!!!!!!!!!!!!!
  return ( // return = rendering / megjelenites / this.shadowroot.innerhtml
    // <> és </> == névtelen wrapper / felsorendu tag (KOTELEZO!!! és el is lehet nevezni as seen in ship.jsx (ajanlott))
    <> 
      <h1>Cruise Ships</h1>
      <main>
        { // javascript kod jon
          json.map( // fuggveny zarojele cska hogy konnyu legyne kovetni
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
