import { createBrowserRouter } from "react-router";
import Rootlayout from "../layouts/Rootlayout";
import Home from "../Pages/Home/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import Authlayout from "../layouts/Authlayout";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import PrivateRoute from "./privateroute";
import Rider from "../Pages/Rider/Rider";
import Sendparcel from "../Pages/SendParcel/Sendparcel";
import DashBoardLayout from "../layouts/DashBoardLayout";
import MyParcels from "../Pages/Dashboard/MyParcels/MyParcels";





export const router = createBrowserRouter([
    {
        path: "/",
        element: <Rootlayout></Rootlayout>,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'rider',
                element: <PrivateRoute><Rider /></PrivateRoute>
            },
            {
                path: 'send-parcel',
                element: <PrivateRoute><Sendparcel /></PrivateRoute>,
                loader: () => fetch('ServiceCenters.json').then(res => res.json())
            },
            {
                path: "coverage",
                element: <Coverage />,
                loader: () => fetch('ServiceCenters.json').then(res => res.json())
            },

        ]
    },
    {
        path: '/',
        element: <Authlayout />,
        children: [
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'register',
                element: <Register />
            }
        ]
    },
    {
        path: 'dashboard',
        element: <PrivateRoute><DashBoardLayout /></PrivateRoute>,
        children: [

            {
                path: 'my-parcels',
                element: <MyParcels />

            }

        ]

    }
]);