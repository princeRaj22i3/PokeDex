import React, { useState, useEffect } from 'react'
import './style.css'

const Pokedex: React.FC = () => {
    const [name, setname] = useState("");
    const [data, setData] = useState<any>(null);
    const [first, setFirst] = useState<boolean>(true);
    const [error, seterror] = useState<string | null>(null);

    useEffect(() => {
        if (data?.cries?.latest) {
            const cry = new Audio(data.cries.latest);
            cry.play();
        }
    }, [data]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setname(e.target.value);
    }

    const handleSearch = async () => {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`)
        if (!response.ok) seterror("Invalid Pokemon Name");
        else seterror(null);
        const json = await response.json()
        setData(json)
        setname("")
    }

    useEffect(() => {
        const fetchInitial = async () => {
            const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
            const json = await response.json();
            setData(json);
            setFirst(false);
        };

        if (first) {
            fetchInitial();
        }
    }, [first]);

    return (
        <div>
            {(data &&
                <div className='con'>
                    <div><h2>{data.name.toUpperCase()}</h2></div>
                    <img src={data.sprites.front_default} alt={data.name} />
                    <div>Type: {data.types.map((t: any) => t.type.name).join(', ')}</div>
                    <div>Height: {(data.height) / 10} m</div>
                    <div>Weight: {(data.weight) / 10} kg</div>
                    <div style={{paddingTop:"10px"}}>{error && <div style={{color:"red"}}>{error}</div>}</div>
                </div>)}

            <div className='search'>
                <div><input type="text" value={name} onChange={handleChange} placeholder='Enter Pokemon Name' /></div>
                <div><button type='submit' onClick={handleSearch}><div>SEARCH</div></button></div>
            </div>
        </div>
    )
}

export default Pokedex