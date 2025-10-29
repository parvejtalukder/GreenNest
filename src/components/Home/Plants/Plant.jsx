import { StarIcon } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';
import Star from '../../../assets/star.png';

const Plant = ({single}) => {
    // console.log(single);
    return (
        <div>
            <div className="card w-auto bg-green-200 shadow-sm">
                    <div className="card-body">
                      <span className="badge badge-xs badge-warning text-black font-bold">{single.rating} <img src={Star} alt="Rating" className='w-3'/></span>
                      <div className="flex justify-between">
                        <h2 className="text-2xl font-bold">{single.plantName}</h2>
                        <span className="text-xl">{single.price} USD</span>
                      </div>
                      <figure className='mt-4'>
                        <img src={single.image} alt={single.plantName} className='w-full h-[200px] rounded-2xl' />
                      </figure>
                      <div className="mt-6">
                        <Link to={`/plants/${single.plantId}`}><button className="btn btn-primary bg-green-800 btn-block border-2 border-green-800">View Details</button></Link>
                      </div>
                    </div>
                </div>
        </div>
    );
};

export default Plant;