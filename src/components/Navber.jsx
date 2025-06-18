import { useState, useContext } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { NavLink } from "react-router";
import { AuthContext } from "../context/AuthProvider";
import { toast } from "react-toastify";
import '../components/style.css';

const Navber = () => {
  const { darkMode, setDarkMode } = useTheme();
  const { logOut, user } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const notify = () => toast('Logout Successfully');

  const handleLogOut = () => {
    logOut()
      .then(() => notify())
      .catch((e) => console.log(e));
  };

  const links = (
    <>
      <li>
        <NavLink to='/' className={({ isActive }) => isActive ? "active" : ""}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to='/allgroups'>All Groups</NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to='/creatgroup'>Create Group</NavLink>
          </li>
          <li>
            <NavLink to='/mygroup'>My Groups</NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar bg-white text-black dark:bg-gray-800 dark:text-white shadow-md px-4">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl font-bold">HobbyHub</a>
      </div>

      {/* Mobile menu icon */}
      <div className="lg:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2">{links}</ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-[64px] left-0 w-full bg-white dark:bg-gray-800 shadow-md z-50 lg:hidden">
          <ul className="menu px-4 py-2 space-y-2">{links}</ul>
        </div>
      )}

      <div className="navbar-end space-x-2">
        {user?.photoURL && (
          <div className="relative w-[40px] h-[40px] group hidden sm:block">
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

        {user ? (
          <button onClick={handleLogOut} className="btn btn-sm btn-primary">
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="btn btn-sm btn-outline">
            Login
          </NavLink>
        )}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="btn btn-ghost text-xl"
        >
          {darkMode ? (
            <FiSun className="text-yellow-400" />
          ) : (
            <FiMoon className="text-gray-800" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Navber;
