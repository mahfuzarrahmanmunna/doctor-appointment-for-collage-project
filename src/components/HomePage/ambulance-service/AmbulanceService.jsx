import React, { useEffect, useState } from 'react';

const AmbulanceService = () => {
  const [ambulance, setAmbulance] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetch('/ambulance.json')
      .then(res => res.json())
      .then(data => setAmbulance(data))
      .catch(err => console.error('Failed to load ambulance data:', err));
  }, []);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = ambulance.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(ambulance.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Ambulance Services</h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          We provide quick and reliable ambulance services across Bangladesh. 
          Choose from advanced, basic, and ICU-equipped ambulances to meet your emergency needs.
        </p>
      </div>

      {/* Ambulance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentItems.map(item => (
          <div key={item.id} className="bg-white border rounded-lg shadow p-4">
            <img src={item.image} alt={item.name} className="w-full h-40 object-cover rounded" />
            <h2 className="text-xl font-semibold mt-2">{item.name}</h2>
            <p><strong>Location:</strong> {item.location}</p>
            <p><strong>Vehicle Type:</strong> {item.vehicle_type}</p>
            <p><strong>Contact:</strong> {item.contact}</p>
            <p><strong>Price per km:</strong> {item.price_per_km} BDT</p>
            <p><strong>Availability:</strong> {item.availability}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-3 py-1 rounded ${
                currentPage === page
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AmbulanceService;
