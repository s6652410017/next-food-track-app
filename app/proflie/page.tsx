'use client';

import React, { useState } from 'react';
import Link from 'next/link'

// Define the interface for the form data
interface FormData {
  fullName: string;
  email: string;
  password?: string; // Password is optional for editing
  gender: string;
  profilePicture: File | null;
}

const Profile = () => {
  // Mock data to simulate an existing user profile
  const [formData, setFormData] = useState<FormData>({
    fullName: 'สมชาย รักดี',
    email: 'somchai.rukdee@example.com',
    password: '',
    gender: 'male',
    profilePicture: null,
  });

  const [previewImage, setPreviewImage] = useState<string | null>('https://placehold.co/150x150/805ad5/ffffff?text=User');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, profilePicture: file }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('ข้อมูลที่บันทึก:', formData);
    // ในแอปจริง, คุณจะส่งข้อมูลนี้ไปยัง API เพื่ออัปเดตข้อมูลผู้ใช้
  };

  const handleBack = () => {
    // This simulates navigating back to the dashboard page.
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-500 to-indigo-700 text-white font-inter">
      <div className="flex flex-col items-center p-8 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl max-w-lg w-full">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
          แก้ไขข้อมูลโปรไฟล์
        </h1>
        <p className="mb-8 text-white/90">
          อัปเดตข้อมูลบัญชีของคุณ
        </p>
        
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          {/* Profile Picture Input with Preview */}
          <div className="flex flex-col items-center">
            {previewImage && (
              <img src={previewImage} alt="Profile Preview" className="w-40 h-40 rounded-full object-cover mb-4 border-4 border-white shadow-lg" />
            )}
            <label htmlFor="profilePicture" className="w-full text-center py-3 px-6 rounded-full font-semibold text-lg bg-white text-indigo-700 hover:bg-gray-200 transition-colors duration-300 cursor-pointer shadow-md">
              <span className="flex items-center justify-center">
                เลือกรูปโปรไฟล์ใหม่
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
          </div>

          {/* Full Name Input */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium mb-1">
              ชื่อ-นามสกุล
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="กรอกชื่อ-นามสกุล..."
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              อีเมล
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="กรอกอีเมล..."
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              รหัสผ่าน
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="กรอกรหัสผ่านใหม่ (หากต้องการเปลี่ยน)..."
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
          </div>

          {/* Gender Selection */}
          <div>
            <label htmlFor="gender" className="block text-sm font-medium mb-1">
              เพศ
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            >
              <option value="" disabled className="text-gray-800">เลือกเพศ...</option>
              <option value="male" className="text-gray-800">ชาย</option>
              <option value="female" className="text-gray-800">หญิง</option>
              <option value="other" className="text-gray-800">อื่นๆ</option>
            </select>
          </div>
          
          {/* Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              type="submit"
              className="flex-1 flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-white text-indigo-700 hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105 shadow-md"
            >
              บันทึก
            </button>
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-gray-600 hover:bg-gray-700 transition-colors duration-300 transform hover:scale-105 shadow-md"
            >
              ย้อนกลับ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
