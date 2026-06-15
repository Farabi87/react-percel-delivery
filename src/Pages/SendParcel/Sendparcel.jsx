import React from 'react';
import { useForm } from 'react-hook-form';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import { useQueryClient } from '@tanstack/react-query';

const Sendparcel = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();

    const { register,
        handleSubmit,
        watch,
    } = useForm({
        defaultValues: {
            senderRegion: '',
            senderDistrict: '',
            receiverRegion: '',
            receiverDistrict: '',
            parcelType: 'document',
            parcelWeight: ''
        }
    });

    const serviceCenters = useLoaderData() || [];
    const regions = [...new Set(serviceCenters.map(center => center.region))];

    const senderRegion = watch('senderRegion');
    const receiverRegion = watch('receiverRegion');
    const senderDistrict = watch('senderDistrict');
    const receiverDistrict = watch('receiverDistrict');
    const parcelWeight = watch('parcelWeight');
    const parcelType = watch('parcelType');

    const districtByRegion = (region) => {
        if (!region) return [];
        const regionDistrics = serviceCenters
            .filter(center => center.region === region)
            .map(center => center.district);
        return [...new Set(regionDistrics)];
    };

    const calculateShippingCost = () => {
        const isDocument = parcelType === 'document';
        const isSameDistrict = senderDistrict && receiverDistrict && senderDistrict === receiverDistrict;
        const weight = parseFloat(parcelWeight);

        if (isDocument) {
            return isSameDistrict ? 60 : 80;
        } else {
            if (!weight || weight <= 0) return 0;

            if (weight < 5) {
                return isSameDistrict ? 110 : 150;
            } else {
                const minCost = isSameDistrict ? 110 : 150;
                const extraWeightCost = weight - 3;
                const extraCost = isSameDistrict ? extraWeightCost * 40 : (extraWeightCost * 40) + 40;
                return minCost + extraCost;
            }
        }
    };

    const handleSendParcel = (data) => {
        const finalCost = calculateShippingCost();
        const finalPayload = { ...data, shippingCost: finalCost };

        Swal.fire({
            title: "Agree with the cost?",
            html: `Your total estimated shipping charge is <strong>৳${finalCost}</strong>.<br>You won't be able to revert this profile once booked!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Confirm Booking!",
            cancelButtonText: "Cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.post('/parcels', finalPayload)
                    .then(response => {
                        console.log('Parcel booking response:', response.data);

                        queryClient.invalidateQueries({ queryKey: ['my-parcels', user?.email] });

                        Swal.fire({
                            title: "Success!",
                            text: `Your parcel booking has been created successfully. Total: ৳${finalCost}`,
                            icon: "success"
                        });
                    })
                    .catch(error => {
                        console.error('Error booking parcel:', error);
                        Swal.fire({
                            title: "Error!",
                            text: "There was an issue creating your parcel booking. Please try again.",
                            icon: "error"
                        });
                    });
            }
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h2 className="text-5xl font-bold mb-6">Send Parcel</h2>
            <form onSubmit={handleSubmit(handleSendParcel)} className="space-y-4">

                {/* Parcel type */}
                <div className="flex items-center space-x-4 p-2 bg-base-100 rounded-lg">
                    <label className="text-sm font-medium mr-4 flex items-center cursor-pointer">
                        <input type="radio" value="document" {...register('parcelType', { required: true })} className="mr-2 radio" />
                        Document
                    </label>
                    <label className="text-sm font-medium mr-4 flex items-center cursor-pointer">
                        <input type="radio" value="non-document" {...register('parcelType', { required: true })} className="mr-2 radio" />
                        Non-document
                    </label>
                </div>

                {/* Parcel info : name , weight */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <fieldset className="fieldset">
                        <label className="label">Parcel Name</label>
                        <input type="text" className="input w-full input-bordered" placeholder="Parcel Name" {...register('parcelName', { required: true })} />
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label">Parcel Weight (kg)</label>
                        <input type="number" step="any" className="input w-full input-bordered" placeholder="Parcel Weight" {...register('parcelWeight', { required: true, min: 0.1 })} />
                    </fieldset>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Sender Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b pb-2">Sender Details</h3>

                        <fieldset className="fieldset">
                            <label className="label">Sender Name</label>
                            <input type="text" className="input w-full input-bordered" defaultValue={user?.displayName || user?.name} placeholder="Sender Name" {...register('senderName', { required: true })} />
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Sender Email</label>
                            {/* 🎯 CRITICAL CHANGE HERE: Changed 'email' to 'senderEmail' to match database query structure */}
                            <input type="email" className="input w-full input-bordered" defaultValue={user?.email} placeholder="Sender Email" {...register('senderEmail', { required: true })} />
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Sender Phone</label>
                            <input type="text" className="input w-full input-bordered" defaultValue={user?.phone} placeholder="Sender Phone" {...register('senderPhone', { required: true })} />
                        </fieldset>

                        {/* Sender Region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Sender's Region</legend>
                            <select {...register('senderRegion', { required: true })} defaultValue="" className="select select-bordered w-full">
                                <option value="" disabled>Pick a region</option>
                                {regions.map((region, index) => (
                                    <option key={index} value={region}>{region}</option>
                                ))}
                            </select>
                        </fieldset>

                        {/* Sender District */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Sender's District</legend>
                            <select {...register('senderDistrict', { required: true })} defaultValue="" className="select select-bordered w-full">
                                <option value="" disabled>Pick a district</option>
                                {districtByRegion(senderRegion).map((district, index) => (
                                    <option key={index} value={district}>{district}</option>
                                ))}
                            </select>
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Sender Address</label>
                            <input type="text" className="input w-full input-bordered" placeholder="Sender Address" {...register('senderAddress', { required: true })} />
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Pick up instructions</label>
                            <textarea className="textarea textarea-bordered w-full h-24" placeholder="Pick up instructions" {...register('pickupInstructions', { required: true })}></textarea>
                        </fieldset>
                    </div>

                    {/* Receiver Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b pb-2">Receiver Details</h3>

                        <fieldset className="fieldset">
                            <label className="label">Receiver Name</label>
                            <input type="text" className="input w-full input-bordered" placeholder="Receiver Name" {...register('receiverName', { required: true })} />
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Receiver Email</label>
                            <input type="email" className="input w-full input-bordered" placeholder="Receiver Email" {...register('receiverEmail', { required: true })} />
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Receiver Phone</label>
                            <input type="text" className="input w-full input-bordered" placeholder="Receiver Phone" {...register('receiverPhone', { required: true })} />
                        </fieldset>

                        {/* Receiver Region */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Receiver Region</legend>
                            <select {...register('receiverRegion', { required: true })} defaultValue="" className="select select-bordered w-full">
                                <option value="" disabled>Pick a region</option>
                                {regions.map((region, index) => (
                                    <option key={index} value={region}>{region}</option>
                                ))}
                            </select>
                        </fieldset>

                        {/* Receiver District */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Receiver District</legend>
                            <select {...register('receiverDistrict', { required: true })} defaultValue="" className="select select-bordered w-full">
                                <option value="" disabled>Pick a district</option>
                                {districtByRegion(receiverRegion).map((district, index) => (
                                    <option key={index} value={district}>{district}</option>
                                ))}
                            </select>
                        </fieldset>

                        {/* Receiver Address */}
                        <fieldset className="fieldset">
                            <label className="label">Receiver Address</label>
                            <input type="text" className="input w-full input-bordered" placeholder="Receiver Address" {...register('receiverAddress', { required: true })} />
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label">Delivery Instructions</label>
                            <textarea className="textarea textarea-bordered w-full h-24" placeholder="Delivery Instructions" {...register('deliveryInstructions', { required: true })}></textarea>
                        </fieldset>
                    </div>
                </div>

                {/* Live Dynamic Delivery Cost Box UI */}
                <div className="p-4 bg-neutral text-neutral-content rounded-xl flex justify-between items-center mt-6">
                    <div>
                        <h4 className="font-semibold text-lg">Calculated Shipping Cost</h4>
                        <p className="text-xs opacity-75">Updates instantly when district, type, or weight changing.</p>
                    </div>
                    <div className="text-3xl font-bold text-success">
                        ৳{calculateShippingCost()}
                    </div>
                </div>

                <input type="submit" value="Send Parcel" className="btn btn-primary mt-4 mb-0 w-full md:w-auto" />
            </form >
        </div >
    );
};

export default Sendparcel;