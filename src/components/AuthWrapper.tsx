import { useState, useEffect } from 'react';
import { Key, Shield } from 'lucide-react';
import { setApiToken } from '../services/api';

interface AuthWrapperProps {
  children: React.ReactNode;
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
  const [token, setToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showTokenInput, setShowTokenInput] = useState(false);

  useEffect(() => {
    // Check if token exists in localStorage
    const savedToken = localStorage.getItem('superAdminToken');
    if (savedToken) {
      setToken(savedToken);
      setApiToken(savedToken);
      setIsAuthenticated(true);
    } else {
      setShowTokenInput(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) {
      localStorage.setItem('superAdminToken', token);
      setApiToken(token);
      setIsAuthenticated(true);
      setShowTokenInput(false);
    }
  };

  if (!isAuthenticated || showTokenInput) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg shadow-red-500/50 mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Super Admin Portal</h1>
            <p className="text-slate-400">Central ANPR Management System</p>
          </div>

          {/* Auth Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-red-50 p-2 rounded-lg">
                <Key className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Super Admin Access</h2>
                <p className="text-sm text-gray-500">Enter super admin token</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-2">
                  Super Admin Token
                </label>
                <input
                  id="token"
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Enter super admin token..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 font-mono text-sm"
                  required
                />
                <p className="mt-2 text-xs text-gray-500">
                  Only super admin organization tokens are accepted
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 px-4 rounded-xl font-medium hover:from-red-700 hover:to-red-600 transition-all shadow-lg shadow-red-500/25"
              >
                Login as Super Admin
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-red-600 mt-0.5" />
                  <div className="text-xs text-red-800">
                    <strong>Restricted Access:</strong> This portal is for super administrators only.
                    You need a super admin organization token to access the system.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-400">
              Authorized Personnel Only
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {children}
      {/* Logout button - can be added to Layout if needed */}
    </>
  );
}
