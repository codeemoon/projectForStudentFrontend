import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function OrdersListPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/orders');
      const data = await response.json();
      if (data.success) {
        setOrders(data.orders);
      } else {
        setError(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12">Loading...</div>;
  if (error) return <div className="text-red-500 text-center py-12">Error: {error}</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">All Orders</h1>
      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders found</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors"
            >
              <h3 className="text-lg font-semibold mb-2">{order.studentName}</h3>
              <p className="text-gray-400 mb-1">{order.email}</p>
              <p className="text-gray-400 mb-1">{order.projectType} Project</p>
              <p className="text-gray-400 mb-1">Status: <span className="font-medium text-green-400">{order.status}</span></p>
              <p className="text-gray-400">Amount: ${order.totalAmount}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersListPage;