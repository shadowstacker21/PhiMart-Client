import img from "../../assets/images/IMG_3104.jpeg"
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import useAuthContext from "../../hooks/useAuthContext";

const Navbar = ({sidebarOpen}) => {
    const {logoutUser}=useAuthContext();
     const navigate=useNavigate();
    return (
        <div className="navbar bg-base-100 border-b">
                       <div className="flex-none lg:hidden">
                           <label htmlFor="drawer-toggle" className="btn btn-square btn-ghost">
                               {sidebarOpen?(
                                   <FiX className="h-5 w-5"/>
                               ):(
                                   <FiMenu className="h-5 w-5"/>
                               )}
       
                           </label>
       
                       </div>
                       <div className="flex-1">
                           <h2 className="text-lg font-semibold">Dashboard</h2>
                       </div>
                       <div className="flex-none">
                           <div className="dropdown dropdown-end">
                               <label tabIndex={0} htmlFor="" className="btn btn-ghost btn-circle avatar">
                                   <div className="w-10 rounded-full">
                                       <img
                                        src={img}
                                         alt="User avater"
                                        />
       
                                   </div>
       
                               </label>
                               <ul tabIndex={0}
                               className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                                   <li>
                                       <Link to="/dashboard/profile" className="justify-between">
                                       profile
                                       <span className="badge">New</span>
                                       </Link>
                                   </li>
                                   <li>
                                       <Link to="/settings">Settings</Link>
                                   </li>
                                   <li>
                                       <Link to="/dashboard">Dashboard</Link>
                                   </li>
                                   <li>
                                       <button onClick={()=>logoutUser(navigate)}>Logout</button>
                                   </li>
                                   
                               </ul>
       
                           </div>
                       </div>
       
                   </div>
    );
};

export default Navbar;