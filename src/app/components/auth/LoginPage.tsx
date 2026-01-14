import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { Loader2, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(username, password);

    if (!success) {
      setError('Username atau password salah. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/logo-fibermedia.png"
              alt="Fibermedia Play"
              className="h-16 object-contain"
            />
          </div>

          {/* Welcome Text */}
          <div>
            <h1 className="text-3xl" style={{ color: '#1f2937' }}>
              Selamat Datang
            </h1>
            <p className="mt-2" style={{ color: '#6b7280' }}>
              Masuk ke akun Anda
            </p>
          </div>

          {/* Demo Accounts Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
            <p className="text-sm" style={{ color: '#1f2937' }}>
              Akun Demo:
            </p>
            <div className="text-xs space-y-1" style={{ color: '#6b7280' }}>
              <p><strong>Sales:</strong> sales / sales123</p>
              <p><strong>Admin:</strong> admin / admin123</p>
              <p><strong>Teknisi:</strong> teknisi / teknisi123</p>
              <p><strong>Superadmin:</strong> superadmin / super123</p>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Masukkan username Anda"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Kata Sandi</Label>
              <Input
                id="password"
                type="password"
                placeholder="Masukkan kata sandi Anda"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <Label
                  htmlFor="remember"
                  className="text-sm cursor-pointer"
                  style={{ color: '#6b7280' }}
                >
                  Ingat saya
                </Label>
              </div>
              <a
                href="#"
                className="text-sm hover:underline"
                style={{ color: '#667eea' }}
              >
                Lupa kata sandi?
              </a>
            </div>

            <Button
              type="submit"
              className="w-full h-11"
              disabled={loading}
              style={{ backgroundColor: '#667eea' }}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sedang masuk...
                </>
              ) : (
                'Masuk'
              )}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm" style={{ color: '#6b7280' }}>
            Belum punya akun?{' '}
            <a href="#" className="hover:underline" style={{ color: '#667eea' }}>
              Daftar
            </a>
          </p>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div
        className="hidden lg:flex lg:w-1/2 items-center justify-center p-12"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        <div className="max-w-lg text-white space-y-6">
          <h2 className="text-4xl">
            Sistem Provisioning Fibermedia Play
          </h2>
          <p className="text-lg opacity-90">
            Kelola proses administrasi layanan internet dengan efisien. Dari sales,
            validasi admin, hingga instalasi teknisi dalam satu platform.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">📊</div>
              <p className="text-sm">Dashboard Real-time</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">✅</div>
              <p className="text-sm">Validasi Otomatis</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">📱</div>
              <p className="text-sm">Akses Mobile</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">🚀</div>
              <p className="text-sm">Deployment Cepat</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
