import React, { useEffect, useState } from 'react';
import api from '../services/api';

interface Donor {
  id: number;
  name: string;
  email: string;
  bloodType: string;
  // add more fields
}

const DonorDashboard: React.FC = () => {
  const [donor, setDonor] = useState<Donor | null>(null);

  useEffect(() => {
    const fetchDonor = async () => {
      try {
        const response = await api.get('/donors/me');
        setDonor(response.data);
      } catch (error) {
        // handle error
      }
    };
    fetchDonor();
  }, []);

  if (!donor) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Donor Dashboard</h1>
      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>
        <p><strong>Name:</strong> {donor.name}</p>
        <p><strong>Email:</strong> {donor.email}</p>
        <p><strong>Blood Type:</strong> {donor.bloodType}</p>
        {/* Add more fields and edit functionality */}
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Donation History</h2>
        {/* List donations */}
      </div>
    </div>
  );
};

export default DonorDashboard;