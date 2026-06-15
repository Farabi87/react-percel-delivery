import React, { use, useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useLoaderData } from 'react-router';

const Coverage = () => {

    const position = [23.6850, 90.3563]; // Center of Bangladesh  
    const serviceCenters = useLoaderData();
    // console.log(serviceCenters);
    const mapRef = useRef(null);


    const handleSearch = (e) => {
        e.preventDefault();
        const location = e.target.search.value;
        const district = serviceCenters.find(center => center.district.toLowerCase().includes(location.toLowerCase()));
        if (district) {
            const coordinates = [district.latitude, district.longitude];
            console.log(district, coordinates);
            mapRef.current.flyTo(coordinates, 13);
        }

    };

    return (
        <div>
            <h2 className="text-5xl">We are available in 64 districts</h2>

            <div>
                {/* search */}
                <form onSubmit={handleSearch} className='mb-3
                '>
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" className="grow" name="search" placeholder="Search" />

                    </label>
                </form>

            </div>
            {/* */}

            <div className='border w-full h-[800px] '>
                <MapContainer center={position}
                    zoom={8}
                    scrollWheelZoom={false}
                    style={{ height: "800px", width: "100%" }}
                    ref={mapRef}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {
                        serviceCenters.map((center, index) => <Marker
                            key={index}
                            position={[center.latitude, center.longitude]}>
                            <Popup>
                                A pretty CSS3 popup. <br /> Easily customizable.

                            </Popup>
                        </Marker>)
                    }

                </MapContainer>


            </div>




        </div>
    );
};

export default Coverage;