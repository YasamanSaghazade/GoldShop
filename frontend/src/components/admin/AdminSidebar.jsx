import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Plus, LogOut, Tags } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore(state => state.logout);

  const menu = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'داشبورد' },
    { to: '/admin/products', icon: Package, label: 'محصولات' },
    { to: '/admin/products/add', icon: Plus, label: 'افزودن محصول' },
    { to: '/admin/categories', icon: Tags, label: 'دسته‌بندی‌ها' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 bg-white border-l border-gray-200 min-h-screen p-6" dir="rtl">
      <h2 className="text-xl font-bold text-gray-900 mb-8">پنل مدیریت</h2>

      <nav className="space-y-1">
        {menu.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to || 
            (item.to !== '/admin/dashboard' && location.pathname.startsWith(item.to));
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${
                isActive
                  ? 'bg-yellow-50 text-yellow-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition mt-8 w-full"
      >
        <LogOut size={18} />
        <span>خروج</span>
      </button>
    </aside>
  );
}

export default AdminSidebar;