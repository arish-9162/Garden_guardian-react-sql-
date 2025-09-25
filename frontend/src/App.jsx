import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';

import {createContext, useState} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";

{/* Public */}
import PublicLayout from "./layouts/PublicLayout.jsx";
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import ProblemsPage from "./pages/Problems.jsx";
import About from "./pages/About.jsx";
import ViewPlants from "./pages/ViewPlants.jsx";
import PlantDetail from "./pages/Plant_Detail.jsx";


import AdminLogin from "./pages/AdminLogin.jsx";
import UserLogin from "./pages/UserLogin.jsx";
import UserSignup from "./pages/UserSignup.jsx";

{/* Admin */}
import AdminLayout from "./layouts/AdminLayout.jsx";
import DashboardAdmin from "./pages/admin/Dashboard.jsx";
import AdminChangePassword from "./pages/admin/ChangePassword.jsx";
import ManagePlants from "./pages/admin/Manage_Plants.jsx";
import ManageCategory from "./pages/admin/Manage_Category.jsx"
import CareInstruction from "./pages/admin/CareInstruction.jsx"
import ManageProblems from "./pages/admin/Problems.jsx"
import PendingOrders from "./pages/admin/PendingOrders.jsx"
import ShippedOrders from "./pages/admin/ShippedOrders.jsx"
import CompletedOrders from "./pages/admin/CompletedOrders.jsx"
import CancelledOrders from "./pages/admin/CancelledOrders.jsx"

{/* User */}
import UserLayout from "./layouts/UserLayout.jsx";
import Dashboard from "./pages/users/Dashboard.jsx";
import Profile from "./pages/users/Profile.jsx";
import ChangePassword from "./pages/users/ChangePassword.jsx";
import Cart from "./pages/users/Cart.jsx";
import MyOrders from "./pages/users/Myorders.jsx";
import Checkout from "./pages/users/Checkout.jsx";
import Thankyou from "./pages/users/ThankYouPage.jsx";

export const NameContext = createContext();

function App() {

    return (
        <BrowserRouter>
                <Routes>
                    {/* Public */}
                    <Route path="/" element={<PublicLayout/>}>
                        <Route index element={<Home/>}/>
                        <Route path={"contact"} element={<Contact/>}/>
                        <Route path={"about"} element={<About/>}/>
                        <Route path={"problem"} element={<ProblemsPage/>}/>
                        <Route path={"fetchplants/:id"} element={<ViewPlants/>}/>
                        <Route path={"fetchplantDetail/:id"} element={<PlantDetail/>}/>

                        <Route path="user-Signup" element={<UserSignup/>}/>
                        <Route path="user-login" element={<UserLogin/>}/>

                        <Route path="admin-login" element={<AdminLogin/>}/>
                    </Route>

                    {/* Admin */}
                    <Route path="/admin" element={<AdminLayout/>}>
                        <Route path="admin-login" element={<AdminLogin/>}/>
                        <Route path="dashboard" element={<DashboardAdmin/>}/>
                        <Route path="changePassword" element={<AdminChangePassword/>}/>
                        <Route path="manage_category" element={<ManageCategory/>}/>
                        <Route path="manage_plant" element={<ManagePlants/>}/>
                        <Route path="manage_care_instruction" element={<CareInstruction/>}/>
                        <Route path={"manage_problem"} element={<ManageProblems/>}/>
                        <Route path={"viewpendingorder"} element={<PendingOrders/>}/>
                        <Route path={"viewapprovedapp"} element={<ShippedOrders/>}/>
                        <Route path={"viewCompletedOrders"} element={<CompletedOrders/>}/>
                        <Route path={"viewCancelledOrders"} element={<CancelledOrders/>}/>

                    </Route>

                    {/* User */}
                    <Route path="/user" element={<UserLayout/>}>
                        <Route path="dashboard" element={<Dashboard/>}/>
                        <Route path="profile" element={<Profile/>}/>
                        <Route path="changePassword" element={<ChangePassword/>}/>
                        <Route path="viewcart" element={<Cart/>}/>
                        <Route path="viewMyorder" element={<MyOrders/>}/>
                        <Route path="checkout" element={<Checkout/>}/>
                        <Route path="thankyou" element={<Thankyou/>}/>
                    </Route>
                </Routes>
        </BrowserRouter>
    )
}

export default App;