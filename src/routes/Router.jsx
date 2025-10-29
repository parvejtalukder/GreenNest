import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Error from "../pages/Error/Error";
import Home from "../pages/Home/Home";
import SPlants from "../pages/Plants/SinglePlants/SPlants";
import Login from "../pages/Auth/Login";
// import { register } from "swiper/element";
import Registration from "../pages/Auth/Registration";
import PlantPage from "../pages/Plants/PlantPage";
import PrivateRoute from "./PrivateRoute";
import Profile from "../pages/Profile/Profile";
import ForgetPass from "../pages/Auth/ForgetPass.jsx/ForgetPass";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <Error></Error>,
    children: [
        {
            path: '/', 
            index: true, 
            Component: Home
        },
        {
            path: '/plants/:Id',
            loader: () => {
                return fetch('/plants.json')
                .then(res => res.json());
            },
            element: <PrivateRoute><SPlants></SPlants></PrivateRoute>,
        },
        {
            path: '/login',
            Component: Login,
        }, 
        {
                    path: '/login/forget',
                    element: <ForgetPass></ForgetPass>,
        },
        {
            path: '/register',
            Component: Registration,    
        },
        {
            path: '/plants',
            element: <PrivateRoute><PlantPage></PlantPage></PrivateRoute>,
        }, 
        {
            path: '/profile',
            element: <PrivateRoute><Profile></Profile></PrivateRoute>
        }
        
    ]
  },
]);

