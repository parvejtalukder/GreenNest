import { Suspense, useEffect, useState } from "react";
import Plant from "./Plants/Plant";
import { Signal } from "lucide-react";

const TopRatedPlants = () => {

    const [Plants, setPlants] = useState([]);

    useEffect(() => {
    fetch("/plants.json")
      .then((res) => res.json())
      .then((data) => {
        setPlants(data); 
      })
      .catch((err) => console.error("Jamela Hoiche", err));
    }, []);

    // console.log(Plants);

    return (
        <div>
            <section className='w-5/6 mx-auto border-t-5 border-b-5 flex flex-col gap-5 border-green-800 border-b-green-800 bg-transparent py-6 my-10 rounded-xl'>
                <h2 className='text-xl text-center lg:text-3xl font-semibold text-green-800'>Top Rated Indoor Plants ({Plants.length})</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                        {
                             Plants.map(single => <Plant key={single.plantId} single={single}></Plant>)
                        }
                    </Suspense>
                </div>
            </section>
        </div>
    );
};

export default TopRatedPlants;