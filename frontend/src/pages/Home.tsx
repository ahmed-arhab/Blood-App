import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">Blood Donation App</h1>
        <p className="text-lg text-gray-700 mb-8">Save lives by donating blood. Join our community today.</p>
        <div className="space-x-4">
          <a href="/login" className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">Login</a>
          <a href="/register" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">Register</a>
        </div>
      </div>
    </div>
  );
};

export default Home;