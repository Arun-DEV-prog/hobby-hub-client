import { useTheme } from "../context/ThemeContext";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { FiSun, FiMoon } from 'react-icons/fi';
import { NavLink } from "react-router";
import '../components/style.css'
import {  useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { toast } from "react-toastify";


const Navber = () => {
  const { darkMode, setDarkMode } = useTheme()
  const {logOut,user}=useContext(AuthContext);

  const notify = () => toast('Logout Successfully');
  const handleLogOut=()=>{
    logOut()
    .then(()=> notify())
    .catch((e)=>console.log(e));
  }

  const links = (
    <>
      <NavLink to='/' className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active" : ""
  }> <li ><a href="#">Home</a></li></NavLink>
      <NavLink to='/allgroups'> <li><a href="#">All Groups</a></li></NavLink>
        { user &&  <NavLink to='/creatgroup'>  <li><p>Create Group</p></li></NavLink>}
     <NavLink to='/mygroup'>  <li><a href="#">My Groups</a></li></NavLink>
    </>
  );

  return (
    <div className="navbar bg-white text-black dark:bg-gray-800 dark:text-white shadow-md">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl font-bold">HobbyHub</a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end space-x-2">
       
        
        {user && user.photoURL && (
          <div className="relative w-[40px] h-[40px] group">
            <div className="absolute left-[-100px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white bg-black px-3 py-1 rounded shadow text-sm whitespace-nowrap z-10">
              {user.displayName}
            </div>
            <img
              className="w-full h-full rounded-full object-cover"
              src={user.photoURL}
              alt="User"
            />
          </div>
        )}
         {user ?( <button onClick={handleLogOut} className="btn btn-sm btn-primary">Logout</button>):( <NavLink to='/login'>Login</NavLink>) }

          <button
          onClick={() => setDarkMode(!darkMode)}
          className="btn btn-ghost text-xl"
        >
          {darkMode ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-gray-800" />} 
               
       

        </button>
      </div>
    </div>
  );
};

export default Navber;
