
function ZeldaCard({character}) {

    return (
        <zeldacard-div>
            <h3>{ character.name }</h3>
            <span class="title">{ character.name }</span>
            <img src={`/img/${character.img}`} alt="{{name}}" />
            <div class="info">
                <label>Faj</label><span class="value">{ character.name }</span>
                <label>Megjelent</label><span class="value">{ character.name }</span>
                <label>Fegyver</label><span class="value">{ character.name }</span>
                <label>Otthon</label><span class="value">{ character.name }</span>
            </div>
        </zeldacard-div>
    )
}

export default ZeldaCard