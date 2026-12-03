import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}