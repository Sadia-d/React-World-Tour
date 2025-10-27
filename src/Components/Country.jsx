import React, { useState } from 'react';

const Country = ({country}) => {
    const {name,flags,capital ,area,population,cca3} = country;

    const [visited,setVisited]= useState(false);
    
    const handleClick =() =>{
        setVisited(!visited)
    }
    

    return (
        <div className={`border border-blue-500 px-6 rounded-lg`}>
            <h1 className='text-2xl py-2'>Name : {name.common}</h1>
            <img className='h-32 w-48' src={flags.png} alt="" srcset="" />
            <div className='flex justify-between mt-3 '>
                <p>Capital : {capital} </p>
                <p>Area : {area}</p>
            </div>
          <div className='flex justify-between'>
              <p className=''>Population : {population}</p>
              <p>Code : {cca3} </p>
          </div>
          <button onClick={handleClick}  className='border px-2 rounded-xl'>{visited ? 'visited' : 'going'}</button>
          {
            visited ? 'I have visited' : 'I want to visit'
          }
        </div>
    );
};

export default Country;