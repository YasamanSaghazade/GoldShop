import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronLeft, Clock, CheckCircle, Truck, XCircle } from 'lucide-react';
import api from '../../services/api';

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/all');
      setOrders(res.data.orders);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      setOrders(orders.map(o => 
        o.id === orderId ? { ...o, status: newStatus } : o
      ));
    } catch (err) {
      alert(err.response?.data?.message || 'خطا در تغییر وضعیت');
    } finally {
      setUpdatingId(null);
    }
  };

  const formatPrice = (num) => num?.toLocaleString('fa-IR');

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fa-IR');
  };

  const getStatusInfo = (status) => {
    const statuses = {
      pending: { label: 'در انتظار پرداخت', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      paid: { label: 'پرداخت شده', color: 'bg-blue-50 text-blue-700 border-blue-200' },
      shipped: { label: 'ارسال شده', color: 'bg-purple-50 text-purple-700 border-purple-200' },
      delivered: { label: 'تحویل داده شده', color: 'bg-green-50 text-green-700 border-green-200' },
      canceled: { label: 'لغو شده', color: 'bg-red-50 text-red-700 border-red-200' },
    };
    return statuses[status] || statuses.pending;
  };

  if (loading) return <p className="text-gray-500">در حال بارگذاری...</p>;
  if (error) return <p className="text-red-500">خطا: {error}</p>;

  return (
    <div dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">سفارش‌ها</h1>
        <span className="text-sm text-gray-500">{orders.length} سفارش</span>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={64} className="text-gray-300 mx-auto mb-6" />
          <p className="text-gray-500">هنوز سفارشی ثبت نشده</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-right px-6 py-4 font-medium">ID</th>
                <th className="text-right px-6 py-4 font-medium">مشتری</th>
                <th className="text-right px-6 py-4 font-medium">تاریخ</th>
                <th className="text-right px-6 py-4 font-medium">مبلغ</th>
                <th className="text-right px-6 py-4 font-medium">وضعیت</th>
                <th className="text-right px-6 py-4 font-medium">تغییر وضعیت</th>
                <th className="text-right px-6 py-4 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map(order => {
                const statusInfo = getStatusInfo(order.status);
                return (
                  <tr key={order.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-500">#{order.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">{order.full_name}</p>
                        <p className="text-xs text-gray-500">{order.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-xs">{formatDate(order.createdAt)}</td>
                    <td className="px-6 py-4 font-bold text-yellow-700">
                      {formatPrice(order.total_amount)} تومان
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className="border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-yellow-500 transition disabled:opacity-50"
                      >
                        <option value="pending">در انتظار پرداخت</option>
                        <option value="paid">پرداخت شده</option>
                        <option value="shipped">ارسال شده</option>
                        <option value="delivered">تحویل داده شده</option>
                        <option value="canceled">لغو شده</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/orders/${order.id}`}
                        className="p-2 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition inline-flex"
                      >
                        <ChevronLeft size={16} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;