import React from 'react';

const Country = ({country}) => {
    console.log(country);
    const {name} = country
    return (
        <div className='border border-blue-500 '>
            <h1>Name : {name.common}</h1>
        </div>
    );
};

export default Country;