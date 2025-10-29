// import React, { useState } from 'react';
// import GIF from '../../../assets/Greenify the Earth.json'
import Earth from '../../../assets/earth.gif'
import { useLoaderData, useParams } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';

const SPlants = () => {

    const notify = () => toast("Consultation Booked!");
    const { Id } = useParams();
    const data = useLoaderData();
    const plant = data.find(one => one.plantId === Number(Id));
    const BookNowSubmit = (e) => {
        e.preventDefault();
        e.target.reset();
        notify();
    }

    return (
        <div className='max-w-6xl mx-auto'>
            <div className='bg-green-200 m-10 rounded-2xl flex flex-col lg:flex-row shadow-sm'>
                <figure>
                    <img src={plant.image} alt={plant.plantName} className='h-full w-full rounded-l-0 rounded-t-2xl lg:rounded-t-none lg:w-[500px] lg:rounded-l-2xl' />
                </figure>
                <section className='w-full text-justify lg:w-3xl flex flex-col justify-center items-center p-10 gap-3 lg:gap-8'>
                    <h2 className='font-bold text-2xl lg:text-4xl'>{plant.plantName}</h2> 
                    <p>{plant.description}</p>
                    <div className='w-full bg-green-900 p-2 rounded-[5px] flex justify-around items-center'>
                        <p className='px-2 text-green-200'><span className='font-bold'>Price: </span> {plant.price} USD</p>
                        <p className='px-2 text-green-200'><span className='font-bold'>Rating: </span> {plant.rating}</p>
                        <p className='px-2 text-green-200'><span className='font-bold'>Stock: </span> {plant.availableStock}</p>
                    </div>
                </section>
            </div>
            <div className='bg-green-200 m-10 p-5 rounded-2xl'>
                <section>
                    <h2 className='text-2xl font-bold text-center py-5 text-green-900'>Book Consultation</h2>
                </section>
                <section className='flex flex-col lg:flex-row justify-around items-center'>
                <section>
                    <figure>
                        <img src={Earth} alt="Book Consultation" className='w-full'/>
                    </figure>
                </section>
                {/* <section>
                    <fieldset className="fieldset m-5 p-5 bg-base-200 border-base-300 rounded-box w-[300px] lg:w-xs">
                <legend className="fieldset-legend">Consultation Booking Form</legend>
                    <form onSubmit={BookNowSubmit}>
                        <label className="label">Name</label>
                        <input type="text" className="input" name='name' id='name' placeholder="Parvej Husen Talukder" />
                        <label className="label">Email</label>
                        <input type="email" className="input" name='email' id='email' placeholder="user@domain.com" />
                        <div className='flex justify-end items-end'>
                        <input className='btn btn-outline btn-success mt-2' type="submit" value="Book Now" />
                        </div>
                    </form>
              </fieldset>
                </section> */}
                <section className='w-full lg:w-1/2 flex justify-center'>
                    <fieldset className='fieldset bg-base-200 border-base-300 rounded-box w-full max-w-md border p-4'>
                    <legend className='fieldset-legend text-center'>Consultation Booking Form</legend>
                    <form onSubmit={BookNowSubmit} className='flex flex-col gap-4'>
                        <label className='label'>Name</label>
                        <input type='text' className='input w-full' name='name' id='name' placeholder='Parvej Husen Talukder' />
                    <label className='label'>Email</label>
                    <input type='email' className='input w-full' name='email' id='email' placeholder='user@domain.com' />
                    <div className='flex justify-center'>
                        <input className='btn btn-outline btn-success border-2 border-green-800 text-green-800 mt-2 w-full max-w-xs' type='submit' value='Book Now'/>
                    </div>
                    </form>
                    </fieldset>
                </section>
            </section>
            </div>
            <ToastContainer />
        </div>
    );
};

export default SPlants;