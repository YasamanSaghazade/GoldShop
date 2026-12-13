import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, ShoppingBag, ShoppingCart, User, LogOut, LayoutDashboard, Search, X } from 'lucide-react';
import logo from '../assets/images/logo.png';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';

function Navbar() {
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const cartCount = useCartStore(state => state.getCount());
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${query.trim()}`);
      setShowSearch(false);
      setQuery('');
    }
  };

  return (
    <>
      <div className="sticky top-4 z-50 px-6">
        <nav className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-4xl shadow-sm">
          <div className="px-6 h-16 flex items-center justify-between">
            
            <Link to="/">
              <img src={logo} alt="GoldShop" className="h-10 w-auto" />
            </Link>

            <div className="flex items-center gap-8">
              <Link to="/products" className="flex items-center gap-2 text-gray-700 hover:text-yellow-600 transition">
                <ShoppingBag size={18} />
                <span>محصولات</span>
              </Link>

              <Link to="/cart" className="relative flex items-center gap-2 text-gray-700 hover:text-yellow-600 transition">
                <ShoppingCart size={18} />
                <span>سبد خرید</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-yellow-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link to="/" className="flex items-center gap-2 text-gray-700 hover:text-yellow-600 transition">
                <Home size={18} />
                <span>خانه</span>
              </Link>

              <button
                onClick={() => setShowSearch(prev => !prev)}
                className="flex items-center gap-2 text-gray-700 hover:text-yellow-600 transition"
              >
                <Search size={18} />
                <span>جستجو</span>
              </button>

              {user ? (
                <div className="flex items-center gap-4 pl-4 border-r border-gray-200">
                  {user.role === 'admin' && (
                    <Link 
                      to="/admin/dashboard" 
                      className="flex items-center gap-2 text-gray-700 hover:text-yellow-600 transition"
                    >
                      <LayoutDashboard size={18} />
                      <span>پنل</span>
                    </Link>
                  )}

                  <span className="text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-full">
                    {user.full_name}
                  </span>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-500 hover:text-red-600 transition"
                  >
                    <LogOut size={18} />
                    <span>خروج</span>
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center gap-2 text-gray-700 hover:text-yellow-600 transition">
                  <User size={18} />
                  <span>ورود</span>
                </Link>
              )}
            </div>
          </div>
        </nav>
      </div>

      {showSearch && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setShowSearch(false)}
          />
          
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-6">
            <form onSubmit={handleSearch}>
              <div className="relative bg-white/80 backdrop-blur-2xl border border-white/60 rounded-full shadow-xl flex items-center gap-3 pl-2 pr-5 py-2">
                <Search size={18} className="text-gray-500 shrink-0" />
                
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجو در محصولات..."
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none py-1.5"
                  autoFocus
                />
                
                <button
                  type="button"
                  onClick={() => setShowSearch(false)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 transition shrink-0"
                >
                  <X size={18} />
                </button>

                <button
                  type="submit"
                  className="bg-linear-to-r from-[#F5C57A] to-[#C98A38] text-white text-xs font-medium px-5 py-2 rounded-full hover:from-[#E8A94E] hover:to-[#B37828] transition shrink-0"
                >
                  جستجو
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </>
  );
}

export default Navbar;