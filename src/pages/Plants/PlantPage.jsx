import React, { Suspense, useEffect, useState } from 'react';
import Plant from '../../components/Home/Plants/Plant';
// import Plants from '../../components/Home/Plants/Plant';

const PlantPage = () => {

    const [Plants, setPlants] = useState([]);

    useEffect(() => {
    fetch("/plants.json")
      .then((res) => res.json())
      .then((data) => {
        setPlants(data); 
      })
      .catch((err) => console.error("Jamela Hoiche", err));
    }, []);

    return (
        <div className='p-10'>
          <h2 className='text-xl text-center lg:text-3xl font-semibold text-green-800 mb-3'>All Plants</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                        {
                             Plants.map(single =>  <Plant key={single.plantId} single={single}></Plant>)
                        }
                    </Suspense>
            </div>
        </div>
    );
};

export default PlantPage;