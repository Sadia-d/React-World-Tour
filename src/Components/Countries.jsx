import React, { useEffect, useState } from 'react';
import Country from './Country';

const Countries = () => {

    const[countries,setCountries]=useState([]);

    useEffect(()=>{
        fetch('https://restcountries.com/v3.1/independent?status=true')
        .then(res => res.json())
        .then(data => setCountries(data))   
    },[])

    return (
        <div>
            <h1 className='text-2xl'>Country : {countries.length} </h1>
            <div className='grid grid-cols-3 gap-6 mt-4 bg-gray-300'>
                {
                    countries.map(country=> <Country

                         country={country} ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;