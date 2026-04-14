import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider, signInWithPopup } from '../lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion, AnimatePresence } from 'motion/react';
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
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <Card className="w-full max-w-md shadow-2xl shadow-gray-200/50 border-none rounded-3xl overflow-hidden">
        <div className="bg-gray-950 p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full -mr-16 -mt-16 blur-3xl" />
          <CardTitle className="text-3xl font-black tracking-tighter uppercase text-white relative z-10">
            WARTA<span className="text-red-600">ADMIN</span>
          </CardTitle>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mt-2 relative z-10">Secure Access Portal</p>
        </div>
        <CardContent className="p-10 bg-white">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-widest"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {error}
            </motion.div>
          )}
          
          <Button 
            onClick={handleGoogleLogin} 
            disabled={loading}
            className="w-full h-16 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-100 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-4 transition-all shadow-sm active:scale-95"
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-gray-200 border-t-red-600 rounded-full animate-spin" />
            ) : (
              <>
                <img src="https://www.google.com/favicon.ico" alt="Google" className="h-5 w-5" />
                Masuk dengan Google
              </>
            )}
          </Button>
          
          <div className="mt-10 pt-8 border-t border-gray-50 text-center">
            <p className="text-[9px] text-gray-400 font-black uppercase tracking-[0.2em] leading-relaxed">
              Hanya administrator terdaftar<br />yang dapat mengakses sistem ini.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
