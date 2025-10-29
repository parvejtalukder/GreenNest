import React from 'react';
import Slider from '../../components/Home/Slider';
import TopRatedPlants from '../../components/Home/TopRatedPlants';
import CareTips from '../../components/Home/CareTips/CareTips';
import Expert from '../../components/Home/Experts/Expert';
import PlantOfTheWeek from '../../components/Home/PlantOfTheWekk/PlantOfTheWeek';

const Home = () => {
    return (
        <div>
            {/* <p>Home</p> */}
            <section >
                <Slider></Slider>
                <TopRatedPlants></TopRatedPlants>
                <PlantOfTheWeek></PlantOfTheWeek>
                <CareTips></CareTips>
                <Expert></Expert>
            </section>
        </div>
    );
};

export default Home;