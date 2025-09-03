'use client';

import React, { useState } from 'react';
import Link from 'next/link';


const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    gender: '',
    profilePicture: null,
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.profilePicture;
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName) newErrors.fullName = 'กรุณากรอกชื่อ-นามสกุล';
    if (!formData.email) newErrors.email = 'กรุณากรอกอีเมล';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
    if (!formData.password) newErrors.password = 'กรุณากรอกรหัสผ่าน';
    else if (formData.password.length < 6) newErrors.password = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร';
    if (!formData.gender) newErrors.gender = 'กรุณาเลือกเพศ';
    if (!formData.profilePicture) newErrors.profilePicture = 'กรุณาเลือกรูปภาพโปรไฟล์';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission logic here
      console.log('Form submitted:', formData);
      setSuccess('ลงทะเบียนสำเร็จแล้ว!');
      setErrors({});
    } else {
      setSuccess(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-400 to-pink-500 text-white font-inter">
      <div className="flex flex-col items-center p-8 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl max-w-lg w-full">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-white">
          Register
        </h1>
        <p className="mb-8 text-white/90">
          Create a new account
        </p>
        
        {success && (
          <div className="mb-4 p-3 bg-green-500 rounded-lg shadow-md text-center w-full">
            {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {/* Full Name Input */}
          <div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
            {errors.fullName && <p className="text-red-300 text-sm mt-1">{errors.fullName}</p>}
          </div>
          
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

          {/* Gender Selection */}
          <div>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            >
              <option value="" disabled className="text-gray-800">Select Gender</option>
              <option value="male" className="text-gray-800">Male</option>
              <option value="female" className="text-gray-800">Female</option>
              <option value="other" className="text-gray-800">Other</option>
            </select>
            {errors.gender && <p className="text-red-300 text-sm mt-1">{errors.gender}</p>}
          </div>

          {/* Profile Picture Input with Preview */}
          <div className="flex flex-col items-center">
            {previewImage && (
              <img src={previewImage} alt="Profile Preview" className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-white shadow-lg" />
            )}
            <label htmlFor="profilePicture" className="w-full text-center py-3 px-6 rounded-full font-semibold text-lg bg-white text-blue-500 hover:bg-gray-200 transition-colors duration-300 cursor-pointer shadow-md">
              <span className="flex items-center justify-center">
                เลือกรูปภาพโปรไฟล์
              </span>
            </label>
            <input
              id="profilePicture"
              type="file"
              name="profilePicture"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {errors.profilePicture && <p className="text-red-300 text-sm mt-1">{errors.profilePicture}</p>}
          </div>
          
          {/* Register Button */}
          <button
            type="submit"
            className="w-full flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-green-500 hover:bg-green-600 transition-colors duration-300 transform hover:scale-105 shadow-md"
          >
            Register
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-white/90">
          Already have an account?{' '}
          <a href="/login" className="font-semibold text-white hover:underline transition-colors duration-300">
            Login here
          </a>
        </p>

      </div>
    </div>
  );
};

export default Register;
