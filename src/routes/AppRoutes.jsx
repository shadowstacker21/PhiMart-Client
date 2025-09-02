import React from 'react';
import { Route, Routes } from 'react-router-dom';
import About from '../pages/About';
import MainLayout from '../Layout/MainLayout';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import PrivateRoute from '../components/PrivateRoute';
import ActivateAccount from '../components/Registration/ActivateAccount';
import DashboardLayout from '../Layout/DashboardLayout';
import Profile from '../pages/Profile';
import ForgotPassword from '../components/Registration/Forgot/ForgotPassword';
import ConfirmResetPassword from '../components/Registration/Forgot/ConfirmResetPassword';


const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            
            <Route element={<MainLayout/>}>
                <Route path='/' element={ <Home/> }></Route>
                <Route path='about' element={<About/>}></Route>
                <Route path='shop' element={<Shop/>}></Route>
                <Route path='login' element={<Login/>}/>
                <Route path='register' element={<Register/>}/>
                <Route path='activate/:uid/:token' element={<ActivateAccount/>}></Route>
                <Route path='reset/password' element={<ForgotPassword/>}></Route>
                <Route path='password/reset/confirm/:uid/:token' element={<ConfirmResetPassword/>}></Route>
                
               
            </Route>
            {/* Private Route */}
            <Route path='dashboard' element={<PrivateRoute>
                <DashboardLayout/>
            </PrivateRoute>}>
             <Route index element={ <Dashboard/> }></Route>
             <Route path='profile' element={<Profile/>} ></Route>

            </Route>
            

        </Routes>
    );
};

export default AppRoutes;