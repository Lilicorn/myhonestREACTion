import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { NavLink } from "react-router";

export default function BrawlerScreen() {


  let { brawlerid } = useParams();
  const [chosenbrawler, setData] = useState(null)
  //console.log(brawlerid)

    useEffect( 
      // en ketzser fetcheltem, tudom nem szep de nem talaltam mas mukodo megoldast??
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
          .then(json => {
            const found = json.find(f => String(f.ID) == brawlerid)
            //console.log(found)
            setData(found)
          })
          .catch(err => console.error('catch', err));
      },
      [brawlerid]
    )


if (!chosenbrawler) { // igen ez kotelezo!! enelkul errort dob!!
    return (
      <div>
         <img src="/loading.svg"></img>
      </div>
    );
  }

  return (
    <bs-div>
      <NavLink className="back-button" to="/"> &lt; </NavLink> 
      
<aside className="description" style={{backgroundColor:"hotpink"}}>
  <div className="h1" style={{ backgroundColor: `${chosenbrawler.Rarity}`}}>
        
    <h1>{chosenbrawler.Name}</h1>
    <p>{chosenbrawler.Type}</p>
  </div>
  <p>desc goes here h djfks</p>
</aside>

      <img src={`/fullbodies/${chosenbrawler.Name}_Skin-Default.webp`}></img>

<aside className="aside" style={{backgroundColor:"hotpink"}}>
  <img src="/loading.svg" height="100"></img>
  <div className="stats">
    
    <p>{chosenbrawler.Health}</p>
    <p>{chosenbrawler.Speed}</p>
    <p>{chosenbrawler.Popularity}</p>
  </div>
  </aside>     

<button> select</button>
<input type="checkbox"></input>
     </bs-div>
     )
}