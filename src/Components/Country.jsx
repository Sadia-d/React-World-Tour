import React from 'react';

const Country = ({country}) => {
    console.log(country);
    const {name,flags,capital ,area,population} = country
    return (
        <div className='border border-blue-500 px-6 rounded-lg'>
            <h1 className='text-2xl py-2'>Name : {name.common}</h1>
            <img src={flags.png} alt="" srcset="" />
            <div className='flex justify-between mt-3'>
                <p>Capital : {capital} </p>
                <p>Area : {area}</p>
            </div>
            <p className='mb-2'>Population : {population}</p>
        </div>
    );
};

export default Country;