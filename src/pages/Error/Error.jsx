import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Err from '../../components/Err';

const Error = () => {
    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            <main className='m-15 flex justify-center items-center h-[300px]'>
                <Err></Err>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default Error;