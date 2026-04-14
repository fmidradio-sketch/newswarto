import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider, signInWithPopup } from '../lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LogIn, AlertCircle } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      // Check if user is the authorized admin
      if (result.user.email === "fmidradio@gmail.com") {
        navigate('/admin/dashboard');
      } else {
        await auth.signOut();
        setError("Akses ditolak. Anda bukan administrator.");
      }
    } catch (err: any) {
      setError("Gagal login: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-2xl border-gray-100">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-black tracking-tighter uppercase">
            Admin <span className="text-red-600">Login</span>
          </CardTitle>
          <CardDescription className="text-gray-500 font-medium">
            Masuk untuk mengelola konten WartaNews
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-center gap-3 text-red-600 text-sm font-bold">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              {error}
            </div>
          )}
          
          <Button 
            onClick={handleGoogleLogin} 
            disabled={loading}
            className="w-full h-14 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-100 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-sm"
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
            ) : (
              <>
                <img src="https://www.google.com/favicon.ico" alt="Google" className="h-5 w-5" />
                Masuk dengan Google
              </>
            )}
          </Button>
          
          <p className="mt-8 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
            Hanya administrator terdaftar yang dapat mengakses halaman ini.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
