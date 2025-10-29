import { TriangleAlert } from 'lucide-react';
import React from 'react';

const Err = () => {
    return (
        <div className='flex flex-col justify-center items-center m-4'>
            <TriangleAlert></TriangleAlert>
            <h2 className='text-red-600 text-6xl'>404</h2>
            <p className='text-red-950'>Page Not Found!</p>
        </div>
    );
};

export default Err;