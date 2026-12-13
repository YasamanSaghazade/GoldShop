import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';

function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore(state => state.items);
  const getTotal = useCartStore(state => state.getTotal);
  const clearCart = useCartStore(state => state.clearCart);
  const user = useAuthStore(state => state.user);
  const token = useAuthStore(state => state.token);

  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    if (user) {
      setForm(prev => ({
        ...prev,
        full_name: user.full_name || '',
        phone: user.phone || '',
      }));
    }
  }, [navigate, user, token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        full_name: form.full_name,
        phone: form.phone,
        address: form.address,
        items: items.map(i => ({ id: i.id, quantity: i.quantity })),
      };

      const res = await api.post('/orders', payload);
      
      clearCart();
      alert('سفارش با موفقیت ثبت شد');
      navigate(`/orders/${res.data.order.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ثبت سفارش');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (num) => num?.toLocaleString('fa-IR');

  if (items.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center" dir="rtl">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">سبد خرید خالی است</h1>
        <button
          onClick={() => navigate('/products')}
          className="bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white px-8 py-3 rounded-xl transition font-medium"
        >
          مشاهده محصولات
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16" dir="rtl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">ثبت سفارش</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-8 space-y-5">
          <h2 className="font-bold text-gray-900 mb-2">اطلاعات ارسال</h2>

          <div>
            <label className="block text-sm text-gray-700 mb-1">نام و نام خانوادگی *</label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">شماره موبایل *</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">آدرس کامل *</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white py-3 rounded-xl transition font-medium disabled:opacity-50"
          >
            {loading ? 'در حال ثبت...' : 'ثبت نهایی سفارش'}
          </button>
        </form>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h2 className="font-bold text-gray-900 mb-6">خلاصه سفارش</h2>

            <div className="space-y-3 mb-6 pb-6 border-b border-gray-100">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.name} × {item.quantity}</span>
                  <span className="font-medium">{formatPrice(item.final_price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between">
              <span className="font-bold text-gray-900">جمع کل</span>
              <span className="font-bold text-yellow-700">
                {formatPrice(getTotal())} تومان
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;