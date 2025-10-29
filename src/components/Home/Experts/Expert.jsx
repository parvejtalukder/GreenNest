import React, {useEffect, useState } from 'react';
import SingleExpert from './SingleExpert';
import Marquee from "react-fast-marquee";

const Expert = () => {
    const [Xpers, setXpers] = useState([]);

    useEffect(() => {
    fetch("/experts.json")
      .then((res) => res.json())
      .then((data) => {
        setXpers(data); 
      })
      .catch((err) => console.error("Jamela Hoiche", err));
    }, []);
    // console.log(Xpers);

    return (
        <div className='w-5/6 mx-auto border-t-5 border-b-5 flex flex-col gap-3 border-green-800 border-b-green-800 bg-green-50 py-6 px-8 my-10 rounded-xl'>
            <h2 className='text-xl text-center lg:text-3xl font-semibold text-green-800'>Our Plant Experts</h2>
            <div className='grid grid-cols-1 lg:grid-cols-4 gap-3'>
                {
                    Xpers.map(one => <SingleExpert key={one.id} one={one}></SingleExpert>)
                }
            </div>
        </div>
    );
};

export default Expert;