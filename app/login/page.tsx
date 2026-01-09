'use client';
import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';
import Button from '@/components/button';
import Input from '@/components/input';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(email, password);
      // Auth context will handle redirect based on role
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2c5f6f] to-[#4a9aaf] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side - Branding */}
        <div className="bg-gradient-to-br from-[#2c5f6f] to-[#4a9aaf] p-12 text-white flex flex-col justify-center">
          <div className="flex items-center mb-8">
            <Stethoscope className="h-12 w-12 mr-4" />
            <div>
              <h1 className="text-3xl font-bold">CLINIC</h1>
              <h2 className="text-xl">Management System</h2>
            </div>
          </div>
          <h3 className="text-2xl font-semibold mb-4">Streamline your healthcare practice</h3>
          <p className="text-[#e8f4f7] text-lg leading-relaxed">
            Comprehensive management solution for modern healthcare providers. 
            Manage patients, appointments, and clinical records all in one place.
          </p>
        </div>
        
        {/* Right Side - Login Form */}
        <div className="p-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#333333] mb-2">Welcome Back</h2>
            <p className="text-[#666666]">Please login to your account</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
            
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-[#4a9aaf] focus:ring-[#4a9aaf]" />
                <span className="ml-2 text-sm text-[#666666]">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#4a9aaf] hover:text-[#2c5f6f]">Forgot Password?</a>
            </div>
            
            <Button type="submit" fullWidth isLoading={isLoading}>
              Login
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-[#666666]">
              Need help? Contact your system administrator
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}