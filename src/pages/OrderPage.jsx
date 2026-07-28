import { useState } from 'react';
import { motion } from 'framer-motion';

function OrderPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    phone: '',
    collegeName: '',
    branch: '',
    projectType: 'Minor',
    requirements: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setOrderId(data.order._id);
      } else {
        console.log('Error:', data.message);
      }
    } catch (err) {
      console.log('Error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto mt-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-github-card border border-github-border rounded-md p-8 text-center"
        >
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-heading text-3xl font-bold text-white mb-4">
            Order Placed Successfully!
          </h1>
          <p className="text-github-text mb-8">Your order has been submitted and is being processed.</p>
          <div className="bg-github-bg border border-github-border rounded-md p-6 mb-8">
            <p className="text-github-text mb-2">Track your order here:</p>
            <p className="font-mono text-lg text-github-accent break-all">/track/{orderId}</p>
          </div>
          <p className="text-sm text-github-text/60">Save this URL to check your order status anytime.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-github-card border border-github-border rounded-md p-8"
      >
        <h2 className="font-heading text-2xl text-white mb-6">Request a Project</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="studentName" className="block text-sm font-medium text-github-text mb-1">
                Student Name <span className="text-github-accent">*</span>
              </label>
              <input
                type="text"
                id="studentName"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                required
                className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors placeholder:text-github-text/40"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-github-text mb-1">
                Email <span className="text-github-accent">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors placeholder:text-github-text/40"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-github-text mb-1">
                Phone <span className="text-github-accent">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors placeholder:text-github-text/40"
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label htmlFor="collegeName" className="block text-sm font-medium text-github-text mb-1">
                College Name
              </label>
              <input
                type="text"
                id="collegeName"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors placeholder:text-github-text/40"
                placeholder="Your college name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="branch" className="block text-sm font-medium text-github-text mb-1">
                Branch
              </label>
              <input
                type="text"
                id="branch"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors placeholder:text-github-text/40"
                placeholder="e.g., Computer Science"
              />
            </div>
            <div>
              <label htmlFor="projectType" className="block text-sm font-medium text-github-text mb-1">
                Project Type <span className="text-github-accent">*</span>
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
                className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors appearance-none cursor-pointer"
              >
                <option value="Minor">Minor Project</option>
                <option value="Major">Major Project</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="requirements" className="block text-sm font-medium text-github-text mb-1">
              Requirements <span className="text-github-accent">*</span>
            </label>
            <textarea
              id="requirements"
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              required
              rows={5}
              className="w-full bg-github-bg border border-github-border rounded-md px-3 py-2 text-github-text focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-colors placeholder:text-github-text/40 resize-none"
              placeholder="Describe your project requirements, features, tech stack preferences, etc..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-github-accent hover:bg-blue-500 text-black font-semibold rounded-md py-2.5 mt-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Confirm Order'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default OrderPage;