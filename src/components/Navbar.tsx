import { Search, User, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';
import ProfilePage from './ProfilePage';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfilePage, setShowProfilePage] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, profile, signOut } = useAuth();

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setIsScrolled(window.scrollY > 0);
    });
  }

  const handleSignOut = async () => {
    await signOut();
    setShowDropdown(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-black/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="flex items-center">
              <img
                src="/MOOVI-Logo.svg"
                alt="Moovi.ai"
                className="h-10 md:h-12 w-auto transition-transform duration-300 hover:scale-105"
              />
            </a>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#new" className="text-gray-300 hover:text-white transition-colors duration-200">
                New
              </a>
              <a href="#popular" className="text-gray-300 hover:text-white transition-colors duration-200">
                Popular
              </a>
              <a href="#upcoming" className="text-gray-300 hover:text-white transition-colors duration-200">
                Upcoming
              </a>
            </div>

            <div className="flex items-center space-x-3 md:space-x-4">
              <button className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
                <Search className="w-5 h-5" />
              </button>

              <div className="hidden lg:flex items-center bg-[#1a1a1a] rounded-full px-4 py-2 border border-gray-800 hover:border-gray-600 transition-colors duration-200">
                <Search className="w-5 h-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search for Movies"
                  className="bg-transparent text-white placeholder-gray-500 outline-none w-48 xl:w-64"
                />
              </div>

              {user && profile ? (
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-gray-800 rounded-full hover:border-[#FF0000] transition-all duration-300 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF0000] to-[#cc0000] flex items-center justify-center">
                      <span className="text-sm font-semibold text-white">
                        {profile.full_name?.charAt(0).toUpperCase() || profile.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="hidden md:block text-white font-medium">{profile.full_name || 'User'}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-[#1a1a1a] border border-gray-800 rounded-xl shadow-2xl overflow-hidden animate-slideDown">
                      <div className="p-4 border-b border-gray-800">
                        <p className="text-white font-semibold">{profile.full_name || 'User'}</p>
                        <p className="text-sm text-gray-400 truncate">{profile.email}</p>
                      </div>
                      <div className="py-2">
                        <button
                          onClick={() => {
                            setShowProfilePage(true);
                            setShowDropdown(false);
                          }}
                          className="w-full px-4 py-2 text-left text-gray-300 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-2"
                        >
                          <User className="w-4 h-4" />
                          Profile Settings
                        </button>
                        <button
                          onClick={handleSignOut}
                          className="w-full px-4 py-2 text-left text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-6 py-2 border border-[#FF0000] text-white rounded-full hover:bg-[#FF0000] transition-all duration-300 hover:scale-105"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      {showProfilePage && <ProfilePage onClose={() => setShowProfilePage(false)} />}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
