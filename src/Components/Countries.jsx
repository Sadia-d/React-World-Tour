import React, { useEffect, useState } from 'react';
import Country from './Country';

const Countries = () => {

    const[countries,setCountries]=useState([]);
    const [visitedCountries , setVisitedCountries] = useState([])

    useEffect(()=>{
        fetch('https://restcountries.com/v3.1/independent?status=true')
        .then(res => res.json())
        .then(data =>setCountries(data))   
    },[])

    const handleVisitedCountry = country =>{

       

        const exist = visitedCountries.find(c => c.cca3  === country.cca3)
        if(exist){
            // const remaining = visitedCountries.filter(c => c.cca3 !== country.cca3 )
            // setVisitedCountries(remaining)
             alert('It is alredy exist')
             return
        }
        else{
              setVisitedCountries(p => [...p , country])
        }

       
    }

    return (
        <div>
            <h1 className='text-2xl'>Country : {countries.length} </h1>
            <div className='border px-8 border-blue-400 mt-5 rounded-xl py-3'>
                <h2 className='text-xl'>Visited country : {visitedCountries.length} </h2>
               <div className='border border-blue-400 w-96 mt-3 py-3  px-8'>
                 {
                    visitedCountries.map((country) => <li>counrty name : {country.name.common}</li>)
                }
               
               </div>
            </div>
            <div className='grid grid-cols-3 gap-6 mt-4 '>
                {
                    countries.map(country=> <Country
                        handleVisitedCountry={handleVisitedCountry}
                         country={country} ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;