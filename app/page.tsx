import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import food from './image/FoodTracker.jpg'
const Home = () => {
  return (
    <>
      {/* Set the page title */}
      <Head>
        <title>Food Tracker</title>
      </Head>

      {/* Main container with a colorful gradient background */}
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-400 to-blue-500 text-white">
        {/* Card-like container for the content */}
        <div className="flex flex-col items-center p-8 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl max-w-lg w-full text-center">
          
          {/* Main title */}
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Welcome To Food Tracker
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl font-light mb-8 text-white/90">
            Track your meals!!!
          </h2>

          {/* Image related to food tracking */}
          <Image
            src={food} // ✅ โหลดจาก public folder
            alt="Food Tracker App"
            width={350}
            height={350}
            className="rounded-2xl mb-8 shadow-2xl transform hover:scale-105"
          />

          {/* Buttons container */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full">
            
            {/* Register button linking to the registration page */}
            <Link href="/register" legacyBehavior>
              <a className="w-full flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-green-500 hover:bg-green-600 transition-colors duration-300 transform hover:scale-105 shadow-md">
                Register
              </a>
            </Link>

            {/* Login button linking to the login page */}
            <Link href="/login" legacyBehavior>
              <a className="w-full flex justify-center items-center py-3 px-6 rounded-full font-semibold text-lg bg-blue-500 hover:bg-blue-600 transition-colors duration-300 transform hover:scale-105 shadow-md">
                Login
              </a>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
