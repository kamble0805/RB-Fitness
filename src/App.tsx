import { useState, useEffect } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Trainers from './pages/Trainers';
import Membership from './pages/Membership';
import Nutrition from './pages/Nutrition';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string } | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Hash change routing effect
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  const handleSelectPlan = (name: string, price: string) => {
    setSelectedPlan({ name, price });
    setIsCheckoutOpen(true);
  };

  const handleJoinClick = () => {
    // Default to 'Premium Membership' when clicking generic 'Join Gym' CTAs
    setSelectedPlan({ name: 'Premium Membership', price: '180' });
    setIsCheckoutOpen(true);
  };

  const handleNavigate = (hash: string) => {
    window.location.hash = hash;
  };

  const renderPage = () => {
    switch (currentPath) {
      case '#/about':
        return <About />;
      case '#/programs':
        return <Programs onJoinClick={handleJoinClick} />;
      case '#/trainers':
        return <Trainers />;
      case '#/membership':
        return <Membership onSelectPlan={handleSelectPlan} />;
      case '#/nutrition':
        return <Nutrition />;
      case '#/gallery':
        return <Gallery />;
      case '#/blog':
        return <Blog />;
      case '#/contact':
        return <Contact />;
      case '#/':
      default:
        return <Home onJoinClick={handleJoinClick} onNavigate={handleNavigate} />;
    }
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-dark-bg text-neutral-100 selection:bg-bronze selection:text-black">
        {/* Floating Glassmorphism Navigation */}
        <Navbar onJoinClick={handleJoinClick} currentPath={currentPath} />

        {/* Dynamic Route Content */}
        <main className="w-full">
          {renderPage()}
        </main>

        {/* Minimal Luxury Editorial Footer */}
        <Footer />

        {/* Custom Multi-Step Interactive Checkout Reservation Modal */}
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          selectedPlan={selectedPlan}
        />
      </div>
    </SmoothScroll>
  );
}
