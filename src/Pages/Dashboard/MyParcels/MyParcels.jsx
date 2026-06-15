import React, { useState } from 'react';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';

const MyParcels = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    // 🎯 QUERY STATE CONTROLS
    const [activeTab, setActiveTab] = useState('all'); // 'all', 'pending', 'delivered', 'cancelled'
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-high', 'price-low'

    // Fetch primary dataset matching the logged-in user
    const { data: parcels = [], isLoading, isError, error } = useQuery({
        queryKey: ['my-parcels', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user.email}`);
            return res.data;
        },
        enabled: !!user?.email,
        staleTime: 0
    });

    if (isLoading) {
        return (
            <div className="flex h-40 items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="p-6 max-w-4xl mx-auto">
                <div className="alert alert-error shadow-lg">
                    <span>Error loading data: {error.message}</span>
                </div>
            </div>
        );
    }

    // 🎯 QUERY RUNTIME FILTER ENGINE (Filters data instantly on the client side)
    let processedParcels = [...parcels];

    // 1. Filter by Status Tabs
    if (activeTab !== 'all') {
        processedParcels = processedParcels.filter(
            parcel => parcel.status?.toLowerCase() === activeTab
        );
    }

    // 2. Filter by Search Query (Scans both Parcel Name and Receiver Name fields)
    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        processedParcels = processedParcels.filter(
            parcel =>
                parcel.parcelName?.toLowerCase().includes(query) ||
                parcel.receiverName?.toLowerCase().includes(query)
        );
    }

    // 3. Apply Sorting Rules
    if (sortBy === 'newest') {
        // Sorts descending by MongoDB ID timestamp
        processedParcels.sort((a, b) => b._id.localeCompare(a._id));
    } else if (sortBy === 'price-high') {
        processedParcels.sort((a, b) => (Number(b.shippingCost || b.cost) || 0) - (Number(a.shippingCost || a.cost) || 0));
    } else if (sortBy === 'price-low') {
        processedParcels.sort((a, b) => (Number(a.shippingCost || a.cost) || 0) - (Number(b.shippingCost || b.cost) || 0));
    }

    // Derived Financial Metric Stat (Safely maps shippingCost or fallback cost field)
    const totalSpent = processedParcels.reduce((sum, item) => sum + (Number(item.shippingCost || item.cost) || 0), 0);

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-6 text-base-content">

            {/* Top Dashboard Header Counter Row */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 border-b pb-4 border-base-200">
                <div>
                    <h2 className='text-3xl font-bold tracking-tight'>
                        My Parcels Dashboard
                    </h2>
                    <p className="text-sm opacity-70">Showing {processedParcels.length} of {parcels.length} total shipments</p>
                </div>

                {/* 🔃 QUERY INTERFACE: Sorting Selector Dropdown */}
                <select
                    className="select select-bordered w-full md:w-52"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="newest">Newest Bookings</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="price-low">Price: Low to High</option>
                </select>
            </div>

            {/* 🔍 QUERY INTERFACE: Dynamic Filter Controls Panel */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-base-200 p-4 rounded-xl">

                {/* Status Tab Group Switches */}
                <div className="tabs tabs-boxed bg-transparent p-0 gap-1 w-full md:w-auto">
                    <button
                        className={`tab ${activeTab === 'all' ? 'tab-active bg-primary text-primary-content font-semibold' : ''}`}
                        onClick={() => setActiveTab('all')}
                    >All</button>
                    <button
                        className={`tab ${activeTab === 'pending' ? 'tab-active bg-primary text-primary-content font-semibold' : ''}`}
                        onClick={() => setActiveTab('pending')}
                    >Pending</button>
                    <button
                        className={`tab ${activeTab === 'delivered' ? 'tab-active bg-primary text-primary-content font-semibold' : ''}`}
                        onClick={() => setActiveTab('delivered')}
                    >Delivered</button>
                    <button
                        className={`tab ${activeTab === 'cancelled' ? 'tab-active bg-primary text-primary-content font-semibold' : ''}`}
                        onClick={() => setActiveTab('cancelled')}
                    >Cancelled</button>
                </div>

                {/* Search Text Input Query */}
                <div className="w-full md:w-80">
                    <input
                        type="text"
                        placeholder="Search parcel or receiver..."
                        className="input input-bordered w-full shadow-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* 📊 LIVE METRIC CARD BLOCK */}
            <div className="stats shadow bg-base-100 border border-base-200 w-full md:w-72">
                <div className="stat">
                    <div className="stat-title font-medium opacity-60">Filtered Subtotal Cost</div>
                    <div className="stat-value text-success flex items-center gap-1">
                        ৳{totalSpent}
                    </div>
                    <div className="stat-desc opacity-50">Recalculates based on filtered results</div>
                </div>
            </div>

            {/* MAIN DYNAMIC DATA LAYOUT RENDERER */}
            {processedParcels.length === 0 ? (
                <div className="text-center py-16 bg-base-100 border border-base-200 rounded-2xl shadow-sm">
                    <p className="text-xl font-medium opacity-60 mb-1">No shipments match your search criteria</p>
                    <p className="text-sm opacity-40">Try adjusting your query tabs or typing a different keyword phrase.</p>
                </div>
            ) : (
                <div className="overflow-x-auto bg-base-100 rounded-xl shadow-md border border-base-200">
                    <table className="table table-zebra w-full">
                        <thead className="bg-base-200 text-sm">
                            <tr>
                                <th>#</th>
                                <th>Parcel Name</th>
                                <th>Receiver Name</th>
                                <th>Destination</th>
                                <th>Tracking Status</th>
                                <th>Cost</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {processedParcels.map((parcel, index) => (
                                <tr key={parcel._id || index} className="hover transition-colors">
                                    <th>{index + 1}</th>
                                    <td className="font-semibold max-w-[200px] truncate">{parcel.parcelName}</td>
                                    <td>{parcel.receiverName}</td>
                                    <td>
                                        {parcel.receiverDistrict
                                            ? `${parcel.receiverDistrict}, ${parcel.receiverRegion}`
                                            : parcel.destination || 'N/A'
                                        }
                                    </td>
                                    <td>
                                        <span className={`badge badge-sm font-medium uppercase px-2 py-2 shadow-sm border-none ${parcel.status?.toLowerCase() === 'delivered' ? 'bg-success text-success-content' :
                                            parcel.status?.toLowerCase() === 'cancelled' ? 'bg-error text-error-content' :
                                                'bg-warning text-warning-content'
                                            }`}>
                                            {parcel.status || 'Pending'}
                                        </span>
                                    </td>
                                    <td className="font-bold text-success text-base">৳{parcel.shippingCost || parcel.cost || 0}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyParcels;