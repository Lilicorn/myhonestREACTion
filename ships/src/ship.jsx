import './App.css' // css import
// egy cosmo dolgot az index.css hataroz meg igazabol

// export default KOTELEZO 
// kulonben importalni igy kell asszem: import {shipelement} as ship from src
export default function Shipelement({ data }) { // ez is fugv mint minden komponens
    return ( // itt a wrapper tag mar el is van nevezve (ez a <></>)
        <ship-data>
            <h2 className='cuclika'>{data.name}</h2>
            <p>by {data.company}</p>
            <table>
                <tr>
                    <th>length:</th>
                    <th>height:</th>
                    <th>passenger capacity:</th>
                    <th>built in:</th>
                </tr>
                <tr>
                    <td>{data.length_m}</td>
                    <td>{data.height_m}</td>
                    <td>{data.passenger_capacity}</td>
                    <td>{data.built_year}</td>
                </tr>
            </table>
            <svg xmlns="http://w3.org" viewBox="0 0 400 60" width="400" height="60" fill="none">
            <path d="M0 30 Q 50 5, 50 30 T 100 30 T 150 30 T 200 30 T 250 30 T 300 30 T 350 30 " stroke="rgb(76, 188, 189)" stroke-width="4" stroke-linecap="round" />
            </svg>
        </ship-data> // es akkor igy faszan tudsz kartyakat generalni adatokbol!!!!
        // ts is a lifesaver 🥹🥹🥹🥹
    )
}