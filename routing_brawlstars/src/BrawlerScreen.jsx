import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import LevelSlider from "./LevelSlider";

export default function BrawlerScreen() {


  let { brawlerid } = useParams();
  const [chosenbrawler, setData] = useState(null)
  const [level, setLevel] = useState(1);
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
        <img src="/ui/loading.svg"></img>
      </div>
    );
  }

  return (
    
    <bs-div>
      <NavLink className="back-button" to="/"> &lt; </NavLink>

      <aside className="description">
        <div className="h1" >

          <svg width="270" height="80" viewBox="0 0 280 80" xmlns="http://www.w3.org/2000/svg">
            <polygon points="0,0 270,0 215,75 0,75" fill={`${chosenbrawler.Rarity}`} stroke="black" stroke-width="2" stroke-linejoin="round" />
            <line x1="215" y1="80" x2="0" y2="80" stroke="#000000" stroke-width="10" stroke-linecap="butt" />

          </svg>
          <h1>{chosenbrawler.Name}</h1>
          <p>{chosenbrawler.Class}</p>
        </div>
        <p>{chosenbrawler.Description}</p>
      </aside>


      <img src={`/fullbodies/${chosenbrawler.Name}_Skin-Default.webp`}></img>


      <aside className="aside">
        <img src="/ui/abilities.PNG" height="100"></img>
        <div className="stats">
          <section className="powerlevel">
            <label>{level}</label>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p>power</p>
              <p style={{ fontSize: "0.75rem", color: "#fd36d4", fontStyle: "italic" }}>max 11</p>
            </div>
            <LevelSlider
              minLevel="1"
              maxLevel="11"
              value={level}
              onValueChange={setLevel}
              color="#fd36d4"
            />
          </section>
          <section className="others">
            <div className="cell">
              <div style={{ backgroundColor: "green" }}>
                <img src="/ui/icon_health.png"></img>
              </div>
              <label style={{ color: "lightgreen" }}>Health</label>
              <p>{chosenbrawler.Health + chosenbrawler.Health * (level - 1) / 10}</p>
            </div>
            <div className="cell">
              <div style={{ backgroundColor: "red" }}>
                <img src="/ui/icon_damage.png"></img>
              </div>
              <label style={{ color: "pink" }}>Damage</label>
              <p>{`${chosenbrawler.Damage.times} ${chosenbrawler.Damage.raw + chosenbrawler.Damage.raw * (level - 1) / 10}`}</p>
            </div>
            <div className="cell">
              <div style={{ backgroundColor: "gold" }}>
                <img src="/ui/icon_speed.png"></img>
              </div>
              <label style={{ color: "lightyellow" }}>Speed</label>
              <p>{chosenbrawler.Speed}
                <LevelSlider
                  minLevel="600"
                  maxLevel="855"
                  value={chosenbrawler.Speed}
                  readOnly
                  color="gold"
                /></p>
            </div>
            <div className="cell">
              <div style={{ backgroundColor: "#1ab1ff" }}>
                <img src="/ui/icon_popularity.png"></img>
              </div>
              <label style={{ color: "lightblue" }}>Popularity</label>
              <p>{chosenbrawler.Popularity}
                <LevelSlider
                  minLevel="0"
                  maxLevel="100"
                  value={chosenbrawler.Popularity}
                  readOnly
                  color="#1ab1ff"
                /></p>
            </div>
          </section>


        </div>
      </aside>

      <div className="uselessbuttons">
        <button type="select">select</button>
        <input type="checkbox"></input>
      </div>
    </bs-div>
  )
}