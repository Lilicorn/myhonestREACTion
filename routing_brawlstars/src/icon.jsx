export default function Icon({ brawler }) {
  
  return (
    <icon-main>
      <p></p>

      <img src="./public/icons/bar.PNG"></img>
      <div
        className="iconimage"
        style={{
          backgroundImage: `url("/icons/${encodeURIComponent(brawler.Name)}_Portrait.webp")`, // space miatt
          backgroundColor: brawler.Rarity,
        }}
      >
        <p>{String(brawler.Name).toUpperCase()}</p>
      </div>
    </icon-main>
  );
}