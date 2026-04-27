import React, { useEffect, useState } from 'react';
import api from '../services/api';

interface HealthCenter {
  id: number;
  name: string;
  location: string;
}

const HealthCenterDashboard: React.FC = () => {
  const [center, setCenter] = useState<HealthCenter | null>(null);
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const centerResponse = await api.get('/health-centers/me');
        setCenter(centerResponse.data);
        const donorsResponse = await api.get('/donors');
        setDonors(donorsResponse.data);
      } catch (error) {
        // handle error
      }
    };
    fetchData();
  }, []);

  if (!center) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Health Center Dashboard</h1>
      <div className="bg-white p-6 rounded shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Center Info</h2>
        <p><strong>Name:</strong> {center.name}</p>
        <p><strong>Location:</strong> {center.location}</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-4">Donors</h2>
        <ul>
          {donors.map((donor: any) => (
            <li key={donor.id} className="bg-white p-4 rounded shadow-md mb-2">
              {donor.name} - {donor.bloodType}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HealthCenterDashboard;