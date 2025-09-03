'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useEffect } from 'react';
import{ useRouter } from 'next/navigation';

// Define the interface for a single food entry
interface FoodEntry {
  id: number;
  date: string;
  foodName: string;
  mealType: string;
  imageUrl: string;
}

// Mock data to simulate fetching from a database
const mockData: FoodEntry[] = [
  { id: 1, date: '2023-10-27', foodName: 'Pizza', mealType: 'Lunch', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Pizza' },
  { id: 2, date: '2023-10-27', foodName: 'Salad', mealType: 'Dinner', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Salad' },
  { id: 3, date: '2023-10-26', foodName: 'Oatmeal', mealType: 'Breakfast', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Oatmeal' },
  { id: 4, date: '2023-10-26', foodName: 'Chicken Soup', mealType: 'Lunch', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Soup' },
  { id: 5, date: '2023-10-26', foodName: 'Steak', mealType: 'Dinner', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Steak' },
  { id: 6, date: '2023-10-25', foodName: 'Sandwich', mealType: 'Lunch', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Sandwich' },
  { id: 7, date: '2023-10-25', foodName: 'Yogurt', mealType: 'Breakfast', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Yogurt' },
  { id: 8, date: '2023-10-25', foodName: 'Fish', mealType: 'Dinner', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Fish' },
  { id: 9, date: '2023-10-24', foodName: 'Sushi', mealType: 'Lunch', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Sushi' },
  { id: 10, date: '2023-10-24', foodName: 'Cereal', mealType: 'Breakfast', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Cereal' },
  { id: 11, date: '2023-10-23', foodName: 'Pancakes', mealType: 'Breakfast', imageUrl: 'https://placehold.co/100x100/A7F3D0/065F46?text=Pancakes' },
];

const Dashboard = () => {
  const [foodEntries, setFoodEntries] = useState<FoodEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  useEffect(() => {
    // Simulate fetching data on component mount
    setFoodEntries(mockData);
  }, []);

  const handleSearch = () => {
    const filteredEntries = mockData.filter(entry =>
      entry.foodName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFoodEntries(filteredEntries);
    setCurrentPage(1); // Reset to the first page after search
  };

  const handleDelete = (id: number) => {
    const updatedEntries = foodEntries.filter(entry => entry.id !== id);
    setFoodEntries(updatedEntries);
    // In a real app, you would make an API call to delete the item from the database.
    console.log(`Deleting item with id: ${id}`);
  };

  const handleEdit = (id: number) => {
    // In a real app, this would redirect to an edit form.
    console.log(`Editing item with id: ${id}`);
  };

  const totalPages = Math.ceil(foodEntries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = foodEntries.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-gray-900 text-white font-inter">
      <div className="flex flex-col items-center p-8 bg-gray-800 rounded-2xl shadow-xl max-w-5xl w-full">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
          Dashboard
        </h1>
        <p className="mb-8 text-gray-400">
          Your Food Tracker
        </p>

        {/* Header with Search and Add Food Button */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex w-full sm:w-auto space-x-2">
            <input
              type="text"
              name="search"
              placeholder="Search food by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-grow p-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
            />
            <button
              onClick={handleSearch}
              className="p-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105 shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          <a
            href="/addfood"
            className="w-full sm:w-auto flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-green-600 hover:bg-green-700 transition-colors duration-300 transform hover:scale-105 shadow-md"
          >
            Add Food
          </a>
        </div>

        {/* Food Entries Table */}
        <div className="overflow-x-auto w-full rounded-xl shadow-lg">
          <table className="min-w-full bg-gray-800 rounded-xl text-gray-200">
            <thead>
              <tr className="bg-gray-700 text-gray-200">
                <th className="py-3 px-4 text-left font-semibold text-sm sm:text-base">Date</th>
                <th className="py-3 px-4 text-left font-semibold text-sm sm:text-base">Food Image</th>
                <th className="py-3 px-4 text-left font-semibold text-sm sm:text-base">Food Name</th>
                <th className="py-3 px-4 text-left font-semibold text-sm sm:text-base hidden sm:table-cell">Meal Type</th>
                <th className="py-3 px-4 text-center font-semibold text-sm sm:text-base">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((entry, index) => (
                <tr key={entry.id} className={`${index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-700'} hover:bg-gray-600 transition-colors duration-200`}>
                  <td className="py-3 px-4">{entry.date}</td>
                  <td className="py-3 px-4">
                    <img src={entry.imageUrl} alt={entry.foodName} className="w-12 h-12 rounded-full object-cover shadow-md" />
                  </td>
                  <td className="py-3 px-4">{entry.foodName}</td>
                  <td className="py-3 px-4 hidden sm:table-cell">{entry.mealType}</td>
                  <td className="py-3 px-4 space-x-2 text-center">
                    <button
                      onClick={() => handleEdit(entry.id)}
                      className="p-2 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors duration-300 transform hover:scale-110 shadow-md text-white"
                      aria-label="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="p-2 rounded-full bg-red-500 hover:bg-red-600 transition-colors duration-300 transform hover:scale-110 shadow-md text-white"
                      aria-label="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center items-center space-x-2 mt-6">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              className={`p-2 rounded-full w-8 h-8 ${currentPage === index + 1 ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
