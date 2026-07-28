import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OrderPage from './pages/OrderPage';
import TrackPage from './pages/TrackPage';

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-github-bg/80 backdrop-blur-md border-b border-github-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
<Link to="/" className="font-heading text-xl font-bold text-github-accent hover:opacity-80 transition-opacity">
              ProjectHub
            </Link>
          <div className="flex items-center gap-8">
            <Link to="/" className="text-sm text-github-text hover:text-white transition-colors">Home</Link>
            <Link to="/track" className="text-sm text-github-text hover:text-white transition-colors">Track Order</Link>
            <Link to="/login" className="border border-github-border rounded-md px-3 py-1 text-sm text-github-text hover:bg-github-card hover:text-white transition-all">
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Layout() {
  return (
    <div className="min-h-screen bg-github-bg text-github-text">
      <Navbar />
      <main className="pt-16 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="order" element={<OrderPage />} />
          <Route path="track" element={<TrackPage />} />
          <Route path="login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// Placeholder for LoginPage
function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="bg-github-card border border-github-border rounded-lg p-8 max-w-md w-full">
        <h2 className="font-heading text-2xl font-bold text-white mb-6 text-center">Sign In</h2>
        <p className="text-center text-github-text text-sm">Login page coming soon...</p>
      </div>
    </div>
  );
}

export default App;