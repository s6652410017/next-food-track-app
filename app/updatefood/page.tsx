'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Define the interface for the form data
interface FormData {
  foodName: string;
  mealType: string;
  imageUrl: string | null;
  date: string;
}

const UpdateFood = () => {
  // Mock data to simulate an existing food item for editing
  const [formData, setFormData] = useState<FormData>({
    foodName: 'ข้าวผัดกะเพราไก่',
    mealType: 'Lunch',
    imageUrl: 'https://placehold.co/400x400/805ad5/ffffff?text=Thai+Basil+Chicken',
    date: '2023-10-27',
  });

  const [previewImage, setPreviewImage] = useState<string | null>(formData.imageUrl);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, imageUrl: URL.createObjectURL(file) }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updated data:', formData);
    // In a real app, you would send this data to an API to update the database record.
  };

  const handleBack = () => {
    // This simulates navigating back to the dashboard page.
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-500 to-sky-500 text-white font-inter">
      <div className="flex flex-col items-center p-8 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl max-w-lg w-full">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
          แก้ไขข้อมูลอาหาร
        </h1>
        <p className="mb-8 text-white/90">
          อัปเดตรายละเอียดอาหาร
        </p>
        
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          {/* Food Image Input with Preview */}
          <div className="flex flex-col items-center">
            {previewImage && (
              <img src={previewImage} alt="Food Preview" className="w-40 h-40 rounded-xl object-cover mb-4 border-4 border-white shadow-lg" />
            )}
            <label htmlFor="imageUrl" className="w-full text-center py-3 px-6 rounded-full font-semibold text-lg bg-white text-sky-500 hover:bg-gray-200 transition-colors duration-300 cursor-pointer shadow-md">
              <span className="flex items-center justify-center">
                เลือกรูปภาพอาหารใหม่
              </span>
            </label>
            <input
              id="imageUrl"
              type="file"
              name="imageUrl"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          
          {/* Food Name Input */}
          <div>
            <label htmlFor="foodName" className="block text-sm font-medium mb-1">
              ชื่ออาหาร
            </label>
            <input
              type="text"
              id="foodName"
              name="foodName"
              value={formData.foodName}
              onChange={handleChange}
              placeholder="กรอกชื่ออาหาร..."
              className="w-full p-3 rounded-xl bg-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
          </div>

          {/* Meal Type Selection */}
          <div>
            <label htmlFor="mealType" className="block text-sm font-medium mb-1">
              มื้ออาหาร
            </label>
            <select
              id="mealType"
              name="mealType"
              value={formData.mealType}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            >
              <option value="" disabled className="text-gray-800">เลือกมื้ออาหาร...</option>
              <option value="Breakfast" className="text-gray-800">มื้อเช้า</option>
              <option value="Lunch" className="text-gray-800">มื้อเที่ยง</option>
              <option value="Dinner" className="text-gray-800">มื้อเย็น</option>
              <option value="Snack" className="text-gray-800">ของว่าง</option>
            </select>
          </div>

          {/* Date Input */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium mb-1">
              วันที่
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition-colors duration-300"
            />
          </div>
          
          {/* Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              type="submit"
              className="flex-1 flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-white text-sky-500 hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105 shadow-md"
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

export default UpdateFood;
