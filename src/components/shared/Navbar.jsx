import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const { user } = useAuth();
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <div className='container mx-auto px-4 w-full flex justify-between'>
        <Link to="/" className="text-2xl font-bold text-green-600">Fresh‑Drop</Link>
      <div className="flex items-center space-x-6">
        <Link to="/" className="hover:text-green-600">Home</Link>
        <Link to="/menu" className="hover:text-green-600">Menu</Link>
        <Link to="/about" className="hover:text-green-600">About</Link>
        <Link to="/cart" className="relative">
          <FaShoppingCart size={20} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            0
          </span>
        </Link>
        {user ? (
          <Link to="/dashboard" className="flex items-center gap-1">
            <FaUser /> {user.name}
          </Link>
        ) : (
          <Link to="/login" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
            Login
          </Link>
        )}
      </div>
      </div>
    </nav>
  );
};

export default Navbar;