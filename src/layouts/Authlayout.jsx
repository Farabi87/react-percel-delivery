import React from 'react';
import ProFastLogo from '../Pages/Shared/ProFastLogo/ProFastLogo';
import { Outlet } from 'react-router';
import authImage from '../assets/authImage.png';

const Authlayout = () => {
    return (
        <div className="max-w-7xl mx-auto min-h-screen">
            <ProFastLogo />

            <div className="flex items-center">
                <div className="flex-1">
                    <Outlet />
                </div>

                <div className="flex-1">
                    <img src={authImage} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Authlayout;