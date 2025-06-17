import { useTheme } from "../context/ThemeContext";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { FiSun, FiMoon } from 'react-icons/fi';
import { NavLink } from "react-router";
import '../components/style.css'


const Navber = () => {
  const { darkMode, setDarkMode } = useTheme()

  const links = (
    <>
      <NavLink to='/' className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active" : ""
  }> <li ><a href="#">Home</a></li></NavLink>
      <li><a href="#">All Groups</a></li>
      <li><a href="#">Create Group</a></li>
      <li><a href="#">My Groups</a></li>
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
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="btn btn-ghost text-xl"
        >
          {darkMode ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-gray-800" />} 
        </button>
        <NavLink to='/login'>Login</NavLink>
      </div>
    </div>
  );
};

export default Navber;
