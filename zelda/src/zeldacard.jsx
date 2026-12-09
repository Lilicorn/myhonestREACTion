
export default function ZeldaCard({character}) {
    // eredetileg "function ZeldaCard(props)"
        // props = komponens attributumai (lista)
    // "const character = props.character"
    // ezt roviditi le a "{character}"
    // vagy akar a "const {character} = props"

    return ( // erosen ajanlott elnevezni a main wrappert 
            // mert igy ismered fel devtoolsban a komponenst!!
            //   vvv     nem lehet uaz mitn a fgv nev!!!!!!!!!!!!!!!!!!!!!!
        <zeldacard-div> 
            <h3>{ character.name }</h3>
            <span className="title">{ character.role }</span>
            <img src={`/img/${character.img}`} alt={`${character.name}`} title={`${character.name}`}/>
            <div class="info">
                <label>Faj</label><span className="value">{ character.race }</span>
                <label>Megjelent</label><span className="value">{ character.appeared }</span>
                <label>Fegyver</label><span className="value">{ character.weapon }</span>
                <label>Otthon</label><span className="value">{ character.location }</span>
            </div>
        </zeldacard-div>
    )
}