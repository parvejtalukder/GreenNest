// import React, { Suspense, useEffect, useState } from 'react';
import React from "react";

const PlantOfTheWeek = () => {
    // const [Plants, setPlants] = useState([]);

    // useEffect(() => {
    // fetch("/plants.json")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     setPlants(data); 
    //   })
    //   .catch((err) => console.error("Jamela Hoiche", err));
    // }, []);

    return (
        <div>
            <div>
                <section className='w-5/6 mx-auto border-t-5 border-b-5 flex flex-col gap-5 border-green-800 border-b-green-800 bg-green-50 py-6 my-10 rounded-xl'>
                    <h2 className='text-xl text-center lg:text-3xl font-semibold text-green-800'>Plant of the Week</h2>
                    <div className="card max-w-2xl lg:max-w-5xl flex flex-col lg:flex-row mx-auto card-side bg-base-100 shadow-sm justify-center items-center">
                        <figure>
                            <img
                                src="https://media.houseandgarden.co.uk/photos/64677ebe23689cbbe1bbad8f/4:3/w_2859,h_2144,c_limit/492766473" />
                        </figure>
                    <div className="card-body">
                        <h2 className="card-title">Peace Lily</h2>
                        <p>The Peace Lily (Spathiphyllum) is an exceptionally graceful houseplant celebrated for its dark, glossy green foliage and stunning white blooms. These 'flowers' are actually modified leaves called spathes, giving the plant an elegant, sophisticated appearance. It is an excellent choice for adding a touch of serene beauty to any space, and it also plays a key role as a natural air purifier. The Peace Lily thrives in low-light conditions, making it perfect for interiors with less sun exposure, but it does require consistent moisture. Its dramatic drooping leaves are a clear signal when it needs water, making its care relatively straightforward for a medium-level plant.</p>
                        <div className="card-actions justify-end">
                        {/* <button className="btn btn-primary">Watch</button> */}
                        <div className='w-full bg-green-900 p-2 rounded-[5px] flex justify-around items-center'>
                        <p className='px-2 text-green-200'><span className='font-bold'>Price: </span> 28 USD</p>
                        <p className='px-2 text-green-200'><span className='font-bold'>Rating: </span> 4.8</p>
                        <p className='px-2 text-green-200'><span className='font-bold'>Stock: </span> 15</p>
                    </div>
                    </div>
                </div>
                </div>
                </section>
            </div>
        </div>
    );
};

export default PlantOfTheWeek;

