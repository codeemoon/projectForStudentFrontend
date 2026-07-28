import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${id}`);
      const data = await response.json();
      if (data.success) {
        setOrder(data.order);
      } else {
        setError(data.message || 'Order not found');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center py-12">Loading...</div>;
  if (error) return <div className="max-w-2xl mx-auto px-4 py-12 text-center text-red-500">Error: {error}</div>;
  if (!order) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/orders" className="inline-block mb-6 text-gray-400 hover:text-white">← Back to Orders</Link>
      <div className="bg-gray-800 rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4">Order Details</h1>
        <div className="grid gap-4">
          <div>
            <label className="block text-gray-500 text-sm">Student Name</label>
            <p className="font-medium">{order.studentName}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Email</label>
            <p className="font-medium">{order.email}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Phone</label>
            <p className="font-medium">{order.phone}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">College</label>
            <p className="font-medium">{order.collegeName || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Branch</label>
            <p className="font-medium">{order.branch || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Project Type</label>
            <p className="font-medium">{order.projectType}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Requirements</label>
            <p className="font-medium whitespace-pre-wrap">{order.requirements || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Total Amount</label>
            <p className="font-medium">${order.totalAmount}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Advance Paid</label>
            <p className="font-medium">{order.advancePaid ? 'Yes' : 'No'}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Final Paid</label>
            <p className="font-medium">{order.finalPaid ? 'Yes' : 'No'}</p>
          </div>
          <div>
            <label className="block text-gray-500 text-sm">Status</label>
            <p className="font-medium text-green-400">{order.status}</p>
          </div>
          {order.previewLink && (
            <div>
              <label className="block text-gray-500 text-sm">Preview Link</label>
              <a href={order.previewLink} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-400 hover:underline">{order.previewLink}</a>
            </div>
          )}
          {order.deliveryLink && (
            <div>
              <label className="block text-gray-500 text-sm">Delivery Link</label>
              <a href={order.deliveryLink} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-400 hover:underline">{order.deliveryLink}</a>
            </div>
          )}
          {order.githubLink && (
            <div>
              <label className="block text-gray-500 text-sm">GitHub Link</label>
              <a href={order.githubLink} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-400 hover:underline">{order.githubLink}</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderDetailPage;