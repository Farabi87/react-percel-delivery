import React from 'react';
import ProFastLogo from '../ProFastLogo/ProFastLogo';
import { NavLink } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import { Link } from 'react-router';


const Navbar = () => {

    const { user, logOut } = useAuth();

    const handleLogout = () => {
        logOut()
            .then(() => {
                // Logout successful, you can perform any additional actions here if needed
            })
            .catch((error) => {
                // Handle logout error
                console.error('Error occurred while logging out:', error);
            });
    };

    const links = (
        <>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/coverage">Coverage</NavLink></li>
            <li><NavLink to="/about-us">About Us</NavLink></li>
            <li><NavLink to="/send-parcel">Send Parcel</NavLink></li>

            {
                user && <><li><NavLink to="/dashboard/my-parcels">My Parcels</NavLink></li></>
            }
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm">

            <div className="navbar-start">

                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>

                    </div>

                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                    >
                        {links}
                    </ul>

                </div>

                <ProFastLogo />

            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>

            <div className="navbar-end">
                {
                    user ? <a className="btn" onClick={handleLogout}>Log out</a>
                        : <Link to="/login" className="btn">Log in</Link>
                }
                <Link
                    to="/rider"
                    className="btn bg-[#CAEB66] border-[#CAEB66] text-black hover:bg-[#b9da58]"
                >
                    Be a rider
                </Link>
            </div>

        </div>
    );
};

export default Navbar;