import React from 'react';
import { Outlet } from 'react-router-dom';
// import Navbar from './Header/Navbar';
import Admnavbar from '../Navbar/Admnavbar.jsx';
import Home from './Home.jsx';

const Admlayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white text-black">
            <Admnavbar />
            <main className="flex-grow p-4">
                <Outlet />
            </main>
            <Home />
        </div>
    );
};

export default Admlayout;