import { NavLink } from 'react-router-dom';
import { FaHome, FaUtensils, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = () => {
  const { logout } = useAuth();
  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="p-4 text-2xl font-bold border-b border-gray-700">Fresh‑Drop</div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" className={({ isActive }) => `flex items-center gap-3 p-2 rounded hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}`}>
          <FaHome /> Dashboard
        </NavLink>
        <NavLink to="/dashboard/orders" className={({ isActive }) => `flex items-center gap-3 p-2 rounded hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}`}>
          <FaUtensils /> Orders
        </NavLink>
        <NavLink to="/dashboard/profile" className={({ isActive }) => `flex items-center gap-3 p-2 rounded hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}`}>
          <FaUser /> Profile
        </NavLink>
        <button onClick={logout} className="flex items-center gap-3 p-2 rounded hover:bg-gray-700 w-full text-left">
          <FaSignOutAlt /> Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;