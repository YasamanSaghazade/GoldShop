import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, ChevronLeft, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import api from '../services/api';
import { useAuthStore } from '../store/authStore';

function MyOrders() {
  const navigate = useNavigate();
  const token = useAuthStore(state => state.token);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/orders' } } });
      return;
    }

    api.get('/orders/my')
      .then(res => setOrders(res.data.orders))
      .catch(err => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [navigate, token]);

  const formatPrice = (num) => num?.toLocaleString('fa-IR');

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fa-IR');
  };

  const getStatusInfo = (status) => {
    const statuses = {
      pending: { label: 'در انتظار پرداخت', icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
      paid: { label: 'پرداخت شده', icon: CheckCircle, color: 'text-blue-600 bg-blue-50' },
      shipped: { label: 'ارسال شده', icon: Truck, color: 'text-purple-600 bg-purple-50' },
      delivered: { label: 'تحویل داده شده', icon: Package, color: 'text-green-600 bg-green-50' },
      canceled: { label: 'لغو شده', icon: XCircle, color: 'text-red-600 bg-red-50' },
    };
    return statuses[status] || statuses.pending;
  };

  if (loading) return <p className="text-center py-20">در حال بارگذاری...</p>;
  if (error) return <p className="text-center py-20 text-red-500">خطا: {error}</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16" dir="rtl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">سفارشات من</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={64} className="text-gray-300 mx-auto mb-6" />
          <h2 className="text-xl font-bold text-gray-900 mb-3">هنوز سفارشی نداری</h2>
          <p className="text-gray-500 mb-8">اولین خریدت رو انجام بده</p>
          <Link
            to="/products"
            className="inline-block bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white px-8 py-3 rounded-xl transition font-medium"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const statusInfo = getStatusInfo(order.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="block bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900">سفارش #{order.id}</span>
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                      <StatusIcon size={14} />
                      {statusInfo.label}
                    </span>
                  </div>
                  <ChevronLeft size={20} className="text-gray-400" />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-6 text-gray-500">
                    <span>تاریخ: {formatDate(order.createdAt)}</span>
                    <span>{order.OrderItems?.length || 0} قلم کالا</span>
                  </div>
                  <span className="font-bold text-yellow-700">
                    {formatPrice(order.total_amount)} تومان
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyOrders;