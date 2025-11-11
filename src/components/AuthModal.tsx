import { useState, useEffect, FormEvent } from 'react';
import { X, Eye, EyeOff, Mail, Lock, User, Chrome } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import PasswordStrengthMeter from './PasswordStrengthMeter';

type AuthView = 'login' | 'signup' | 'forgot-password' | 'success';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: AuthView;
}

interface FormData {
  email: string;
  password: string;
  fullName: string;
}

const FORM_DRAFT_KEY = 'moovi_auth_draft';

export default function AuthModal({ isOpen, onClose, initialView = 'login' }: AuthModalProps) {
  const { signIn, signUp, resetPassword, profile } = useAuth();
  const [view, setView] = useState<AuthView>(initialView);
  const [formData, setFormData] = useState<FormData>({ email: '', password: '', fullName: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const draft = localStorage.getItem(FORM_DRAFT_KEY);
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setFormData(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Failed to parse form draft');
      }
    }
  }, []);

  useEffect(() => {
    if (formData.email || formData.fullName) {
      localStorage.setItem(FORM_DRAFT_KEY, JSON.stringify({
        email: formData.email,
        fullName: formData.fullName
      }));
    }
  }, [formData.email, formData.fullName]);

  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  const clearDraft = () => {
    localStorage.removeItem(FORM_DRAFT_KEY);
  };

  const handleClose = () => {
    setError('');
    setSuccessMessage('');
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (view === 'login') {
        const { error } = await signIn(formData.email, formData.password);
        if (error) {
          setError(error.message);
        } else {
          clearDraft();
          setSuccessMessage(`Welcome back! Last login: ${profile?.last_login_at ? new Date(profile.last_login_at).toLocaleString() : 'First time'}`);
          setTimeout(() => {
            handleClose();
          }, 2000);
        }
      } else if (view === 'signup') {
        if (!formData.fullName.trim()) {
          setError('Full name is required');
          setLoading(false);
          return;
        }
        const { error } = await signUp(formData.email, formData.password, formData.fullName);
        if (error) {
          setError(error.message);
        } else {
          clearDraft();
          setView('success');
        }
      } else if (view === 'forgot-password') {
        const { error } = await resetPassword(formData.email);
        if (error) {
          setError(error.message);
        } else {
          setSuccessMessage('Password reset email sent! Check your inbox.');
          setTimeout(() => {
            setView('login');
            setSuccessMessage('');
          }, 3000);
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    setError(`${provider} login coming soon!`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-2xl shadow-2xl
                   max-w-[450px] sm:max-w-[450px] md:max-w-[450px]
                   max-h-[95vh] overflow-y-auto
                   border border-gray-800
                   animate-slideUp"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {view === 'success' ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-green-500/10 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">Welcome to Moovi!</h2>
              <p className="text-gray-400 mb-6">
                Your account has been created successfully. You can now start exploring movies and TV shows.
              </p>
              <button
                onClick={handleClose}
                className="px-8 py-3 bg-[#FF0000] text-white rounded-lg font-semibold hover:bg-[#cc0000] transition-colors"
              >
                Start Exploring
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  {view === 'login' && 'Welcome Back'}
                  {view === 'signup' && 'Create Account'}
                  {view === 'forgot-password' && 'Reset Password'}
                </h2>
                <p className="text-gray-400">
                  {view === 'login' && 'Sign in to continue to Moovi'}
                  {view === 'signup' && 'Join Moovi to discover amazing content'}
                  {view === 'forgot-password' && 'Enter your email to reset your password'}
                </p>
              </div>

              {successMessage && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
                  {successMessage}
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {view === 'signup' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#FF0000] transition-colors"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#FF0000] transition-colors"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                {view !== 'forgot-password' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full pl-11 pr-12 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#FF0000] transition-colors"
                        placeholder="••••••••"
                        required
                        minLength={8}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {view === 'signup' && <PasswordStrengthMeter password={formData.password} />}
                  </div>
                )}

                {view === 'login' && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-gray-400 cursor-pointer hover:text-gray-300">
                      <input type="checkbox" className="mr-2 rounded" />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() => setView('forgot-password')}
                      className="text-[#FF0000] hover:text-[#cc0000] transition-colors font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#FF0000] text-white rounded-lg font-semibold hover:bg-[#cc0000] transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {loading ? 'Processing...' : (
                    <>
                      {view === 'login' && 'Sign In'}
                      {view === 'signup' && 'Create Account'}
                      {view === 'forgot-password' && 'Send Reset Link'}
                    </>
                  )}
                </button>
              </form>

              {view !== 'forgot-password' && (
                <>
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] text-gray-400">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSocialLogin('Google')}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white hover:border-gray-600 transition-all transform hover:scale-[1.02] active:scale-[0.98] min-h-[44px]"
                    >
                      <Chrome className="w-5 h-5" />
                      <span className="hidden sm:inline">Google</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSocialLogin('Facebook')}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white hover:border-gray-600 transition-all transform hover:scale-[1.02] active:scale-[0.98] min-h-[44px]"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      <span className="hidden sm:inline">Facebook</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSocialLogin('Apple')}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white hover:border-gray-600 transition-all transform hover:scale-[1.02] active:scale-[0.98] min-h-[44px]"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                      </svg>
                      <span className="hidden sm:inline">Apple</span>
                    </button>
                  </div>
                </>
              )}

              <div className="mt-6 text-center text-sm text-gray-400">
                {view === 'login' && (
                  <>
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => { setView('signup'); setError(''); }}
                      className="text-[#FF0000] hover:text-[#cc0000] transition-colors font-medium"
                    >
                      Sign up
                    </button>
                  </>
                )}
                {view === 'signup' && (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => { setView('login'); setError(''); }}
                      className="text-[#FF0000] hover:text-[#cc0000] transition-colors font-medium"
                    >
                      Sign in
                    </button>
                  </>
                )}
                {view === 'forgot-password' && (
                  <>
                    Remember your password?{' '}
                    <button
                      type="button"
                      onClick={() => { setView('login'); setError(''); }}
                      className="text-[#FF0000] hover:text-[#cc0000] transition-colors font-medium"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
