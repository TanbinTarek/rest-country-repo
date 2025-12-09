import React, { useState } from 'react'
import "./country.css"


const Country = ({ country, handleVisitedCountries }) => {
    const [visited, setVisited] = useState(false);
    // console.log(handleVisitedCountries)


    const handleVisited = () => {
        // if (visited === true) {
        //     setVisited(false);
        // }
        // else {
        //     setVisited(true);
        // }
        setVisited(!visited);
        handleVisitedCountries(country);
    }


    return (
        <div className={`country ${visited && 'country-visited'}`}>

            <img src={country.flags.png} alt="" />
            <h2>Name : {country.name.common}</h2>
            <h4>Official Name : {country.name.official}</h4>
            <button
                onClick={handleVisited}>{
                    visited ? 'Visited' : 'Not Visited'}
            </button>


        </div>

    )
}

export default Country