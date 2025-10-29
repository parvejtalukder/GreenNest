import React from 'react';

const CareTips = () => {
    return (
        <div>
            <section className='w-5/6 mx-auto border-t-5 border-b-5 flex flex-col gap-3 border-green-800 border-b-green-800 bg-green-50 py-6 px-8 my-10 rounded-xl'>
                <h2 className='text-xl text-center lg:text-3xl font-semibold text-green-800'>Plant Care Tips</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div className='rounded-2xl py-3 px-7 bg-green-200 hover:bg-green-100 shadow-sm flex flex-col justify-center items-center'>
                        <h2 className='text-green-800 text-2xl font-bold text-center'>Watering</h2>
                        <p className='text-gray-800 text-justify'>Most plants prefer soil to dry out between waterings. Check the top inch of soil before adding more water.</p>
                    </div>
                    <div className='rounded-2xl py-3 px-7 bg-green-200 hover:bg-green-100 shadow-sm flex flex-col justify-center items-center'>
                        <h2 className='text-green-800 text-2xl font-bold text-center'>Sunlight</h2>
                        <p className='text-gray-800 text-justify'>Bright, indirect light is a safe bet for many indoor plants. Avoid direct sun which can scorch leaves.</p>
                    </div>
                    <div className='rounded-2xl py-3 px-7 bg-green-200 hover:bg-green-100 shadow-sm flex flex-col justify-center items-center'>
                        <h2 className='text-green-800 text-2xl font-bold text-center'>Fertilizing</h2>
                        <p className='text-gray-800 text-justify'>Feed your plants during the growing season (spring/summer) with a balanced fertilizer every 4-6 weeks.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareTips;