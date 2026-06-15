import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const ReviewCard = ({ review }) => {
    const { userName, review: testimonial, user_photoURL } = review;
    return (
        <div className="card bg-base-100 shadow-xl rounded-3xl p-8 max-w-sm border border-gray-100">

            {/* Quote Icon */}
            <div className="text-5xl text-cyan-200 mb-6">
                <FaQuoteLeft className='text-primary text-2xl mb-4' />
            </div>

            {/* Review Text */}
            <p className="text-gray-500 leading-8 text-lg border-b-2 border-dashed border-cyan-300 pb-8">
                {testimonial}
            </p>

            {/* User Info */}
            <div className="flex items-center gap-4 pt-6">

                {/* Avatar */}
                <div className="w-14 h-14 rounded-full bg-teal-800">
                    <img src={user_photoURL} alt={userName} className="w-full h-full object-cover rounded-full" />
                </div>

                {/* Name & Role */}
                <div>
                    <h2 className="text-2xl font-bold text-teal-900">
                        {userName}
                    </h2>

                    <p className="text-gray-500 text-lg">
                        Senior Product Designer
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ReviewCard;