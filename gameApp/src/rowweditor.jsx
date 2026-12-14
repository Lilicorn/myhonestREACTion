import { useState } from "react"

export default function RowEdit({ data }) {

    const [title, setTitle] = useState(data?.title)
    const [ageRating, setAgeRating] = useState(data?.ageRating)
    const [genre, setGenre] = useState(data?.genre)

    const [allData, setData] = useState(data)


    return (
        <>
            <input id="title" type="text" value={title} onInput={event => setTitle(event.target.value)}></input>
            
                <label>genre</label>
                <input type="text" value={genre} onInput={event => setGenre(event.target.value)}></input>
                <label>age rating</label>
                <input type="text" value={ageRating} onInput={event => setAgeRating(event.target.value)}></input>

                <button onClick={() => { 
                    let obj = allData;
                    if (obj.title != title) {
                        obj.title = title;
                    }
                    }}>save</button>
                <button onClick={() => { }}>delete</button>
           
        </>
    )
}