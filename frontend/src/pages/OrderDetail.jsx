import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Clock, Package, Truck, XCircle } from 'lucide-react';
import api from '../services/api';

function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then(res => setOrder(res.data.order))
      .catch(err => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const formatPrice = (num) => num?.toLocaleString('fa-IR');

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

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fa-IR');
  };

  if (loading) return <p className="text-center py-20">در حال بارگذاری...</p>;
  if (error) return <p className="text-center py-20 text-red-500">خطا: {error}</p>;
  if (!order) return null;

  const statusInfo = getStatusInfo(order.status);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16" dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">سفارش #{order.id}</h1>
          <p className="text-sm text-gray-500">تاریخ ثبت: {formatDate(order.createdAt)}</p>
        </div>

        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${statusInfo.color}`}>
          <StatusIcon size={18} />
          <span className="font-medium text-sm">{statusInfo.label}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4">اطلاعات ارسال</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">نام گیرنده:</span>
            <span className="font-medium mr-2">{order.full_name}</span>
          </div>
          <div>
            <span className="text-gray-500">شماره تماس:</span>
            <span className="font-medium mr-2">{order.phone}</span>
          </div>
          <div className="md:col-span-2">
            <span className="text-gray-500">آدرس:</span>
            <span className="font-medium mr-2">{order.address}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4">اقلام سفارش</h2>
        <div className="space-y-4">
          {order.OrderItems?.map(item => (
            <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <p className="font-medium text-gray-900">{item.product_name}</p>
                <p className="text-sm text-gray-500">تعداد: {item.quantity}</p>
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-500">{formatPrice(item.unit_price)} × {item.quantity}</p>
                <p className="font-bold text-gray-900">{formatPrice(item.total_price)} تومان</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-900">جمع کل</span>
          <span className="font-bold text-yellow-700 text-xl">
            {formatPrice(order.total_amount)} تومان
          </span>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/products"
          className="text-gray-500 hover:text-gray-900 transition"
        >
          بازگشت به فروشگاه
        </Link>
      </div>
    </div>
  );
}

export default OrderDetail;