import { PhoneCall } from 'lucide-react';
import React from 'react';

const SingleExpert = ({one}) => {
    return (
        <div>
            <section className='w-full bg-green-200 hover:bg-green-100 p-5 rounded-2xl flex flex-col justify-center items-center'>
                <figure className='p-4'>
                    <img src={one.image} alt={one.name} className='rounded-full border-2' />
                </figure>
                <div className='flex flex-col justify-center items-center gap-0'>
                    <h2 className='font-bold text-2xl text-green-800'>{one.name}</h2>
                    <h3 className='font-medium text-[16px] text-gray-600'>{one.specialization}</h3>
                    <p className='flex justify-center items-center gap-1 text-green-900 font-bold text-xl'> <PhoneCall></PhoneCall> {one.phone}</p>
                </div>
            </section>
        </div>
    );
};

export default SingleExpert;