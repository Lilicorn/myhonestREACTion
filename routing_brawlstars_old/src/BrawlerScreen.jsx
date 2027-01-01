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
        <p>loading</p>
      </div>
    );
  }

  return (
    <bs-div>
      <NavLink to="/"> &lt; </NavLink> 

      <h1>chosen brawler: {chosenbrawler.Name}</h1>
     </bs-div>)
}