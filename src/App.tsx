import { useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import USPSection from './components/USPSection';
import HowItWorks from './components/HowItWorks';
import Platforms from './components/Platforms';
import TopMovies from './components/TopMovies';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    document.title = 'Moovi.ai - Your Personal Movie Discovery Platform';
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#0a0a0a] overflow-x-hidden">
        <Navbar />
        <main>
          <HeroSection />
          <HowItWorks />
          <Platforms />
          <USPSection />
          <TopMovies />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
