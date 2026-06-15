import React from 'react';
import tracking from '../../../assets/Features/Live parcel .png'
import safe from '../../../assets/Features/safe delivery.png'
import support from '../../../assets/Features/247 call.png'

const Features = () => {
    return (
        <section className="py-20 bg-base-200">

            <div className="max-w-6xl mx-auto px-4 space-y-6">

                {/* Card 1 */}
                <div className="bg-base-100 rounded-xl p-8 flex items-center gap-10 shadow-sm">

                    <img
                        src={tracking}
                        className="w-40"
                        alt="tracking"
                    />

                    <div className="border-l border-dashed pl-10">

                        <h3 className="text-lg font-semibold mb-2">
                            Live Parcel Tracking
                        </h3>

                        <p className="text-gray-500 text-sm">
                            Stay updated in real-time with our live parcel tracking feature.
                            From pick-up to delivery, monitor your shipment’s journey and
                            receive instant updates for complete peace of mind.
                        </p>

                    </div>
                </div>


                {/* Card 2 */}
                <div className="bg-base-100 rounded-xl p-8 flex items-center gap-10 shadow-sm">

                    <img
                        src={safe}
                        className="w-40"
                        alt="safe"
                    />

                    <div className="border-l border-dashed pl-10">

                        <h3 className="text-lg font-semibold mb-2">
                            100% Safe Delivery
                        </h3>

                        <p className="text-gray-500 text-sm">
                            We ensure your parcels are handled with the utmost care and
                            delivered securely to their destination. Our reliable process
                            guarantees safe and damage-free delivery every time.
                        </p>

                    </div>
                </div>


                {/* Card 3 */}
                <div className="bg-base-100 rounded-xl p-8 flex items-center gap-10 shadow-sm">

                    <img
                        src={support}
                        className="w-40"
                        alt="support"
                    />

                    <div className="border-l border-dashed pl-10">

                        <h3 className="text-lg font-semibold mb-2">
                            24/7 Call Center Support
                        </h3>

                        <p className="text-gray-500 text-sm">
                            Our dedicated support team is available around the clock to
                            assist you with any questions, updates, or delivery concerns —
                            anytime you need us.
                        </p>

                    </div>
                </div>

            </div>

        </section>
    );
};

export default Features;