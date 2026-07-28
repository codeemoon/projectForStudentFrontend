import { useState } from 'react';
import { motion } from 'framer-motion';

function TrackPage() {
  const [orderId, setOrderId] = useState('');
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${orderId.trim()}`);
      const data = await response.json();
      if (data.success) {
        setOrderData(data.order);
      } else {
        setError(data.message || 'Order not found');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Created': return 'bg-yellow-500 text-gray-900';
      case 'Advance-Paid': return 'bg-yellow-500 text-gray-900';
      case 'In-Progress': return 'bg-blue-500 text-white';
      case 'Ready-For-Preview': return 'bg-purple-500 text-white';
      case 'Delivered': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-4">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 shadow-2xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Track Order
            </h1>
            <p className="text-gray-400 mt-2">Enter your Order ID to check status</p>
          </div>

          <form onSubmit={handleTrack} className="mb-8">
            <div className="flex gap-3">
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Paste Order ID here"
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-purple-700 disabled:to-pink-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg shadow-purple-500/25"
              >
                {loading ? 'Tracking...' : 'Track Order'}
              </button>
            </div>
            {error && (
              <p className="text-red-400 text-sm mt-3 text-center">{error}</p>
            )}
          </form>

          {orderData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-900/50 border border-gray-700 rounded-xl p-6"
            >
              <div className="text-center mb-6">
                <p className="text-gray-400 text-sm mb-1">Order ID</p>
                <p className="font-mono text-lg text-purple-400 break-all">{orderData._id}</p>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <p className="text-gray-500 text-sm mb-1">Student Name</p>
                  <p className="text-xl font-semibold text-white">{orderData.studentName}</p>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4">
                  <p className="text-gray-500 text-sm mb-1">Project Type</p>
                  <p className="text-xl font-semibold text-white">{orderData.projectType} Project</p>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4">
                  <p className="text-gray-500 text-sm mb-2">Status</p>
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${getStatusColor(orderData.status)}`}>
                    {orderData.status}
                  </span>
                </div>
              </div>

              <p className="text-center text-gray-500 text-sm mt-6">
                Use this Order ID to check status anytime
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default TrackPage;