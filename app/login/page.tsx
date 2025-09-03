'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useEffect } from 'react';
import{ useRouter } from 'next/navigation';
// This is the Login page component for the Food Tracker application.
// It uses Tailwind CSS for all styling and includes form validation.
const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear the error for the changed field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'กรุณากรอกอีเมล';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
    if (!formData.password) newErrors.password = 'กรุณากรอกรหัสผ่าน';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

    const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission logic here
      router.push('/dashbord');
      console.log('Form submitted:', formData);
      setSuccess('เข้าสู่ระบบสำเร็จแล้ว!');
      setErrors({});
    } else {
      setSuccess(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-400 to-purple-500 text-white font-inter">
      <div className="flex flex-col items-center p-8 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl max-w-lg w-full">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-white">
          Login
        </h1>
        <p className="mb-8 text-white/90">
          Welcome back!
        </p>
        
        {success && (
          <div className="mb-4 p-3 bg-green-500 rounded-lg shadow-md text-center w-full">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* Email Input */}
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
            {errors.email && <p className="text-red-300 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password Input */}
          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
            {errors.password && <p className="text-red-300 text-sm mt-1">{errors.password}</p>}
          </div>
          
          {/* Login Button */}
          <button
            type="submit"
            className="w-full flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-indigo-500 hover:bg-indigo-600 transition-colors duration-300 transform hover:scale-105 shadow-md"
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-8 text-white/90">
          Don't have an account?{' '}
          <a href="/register" className="font-semibold text-white hover:underline transition-colors duration-300">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
