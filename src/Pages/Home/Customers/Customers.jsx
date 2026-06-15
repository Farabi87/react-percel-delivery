import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

import logo1 from '../../../assets/brands/amazon.png'
import logo2 from '../../../assets/brands/amazon_vector.png'
import logo3 from '../../../assets/brands/casio.png'
import logo4 from '../../../assets/brands/moonstar.png'
import logo5 from '../../../assets/brands/randstad.png'
import logo6 from '../../../assets/brands/star.png'
import logo7 from '../../../assets/brands/start_people.png'

const Customers = () => {

    const logos = [
        logo1,
        logo2,
        logo3,
        logo4,
        logo5,
        logo6,
        logo7
    ];

    return (
        <section className="py-16 bg-base-200">

            <div className="max-w-7xl mx-auto px-4">

                <h2 className="text-3xl font-bold text-center mb-12">
                    Our Trusted Clients
                </h2>

                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={100}
                    slidesPerView={5}
                    loop={true}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false
                    }}
                    speed={4000}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 }
                    }}
                >

                    {logos.map((logo, index) => (
                        <SwiperSlide key={index}>
                            <div className="flex justify-center items-center">

                                <img
                                    src={logo}
                                    alt="client logo"
                                    className="h-6-auto grayscale hover:grayscale-0 transition duration-300"
                                />

                            </div>
                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>

        </section>

    );
};

export default Customers;