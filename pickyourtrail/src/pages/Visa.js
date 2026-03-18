import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import './Visa.css';

const VisaPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false); // For marital & employment status modal
  const [showVisaRequirementsModal, setShowVisaRequirementsModal] = useState(false); // For visa requirements modal
  const [maritalStatus, setMaritalStatus] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");
  const [visaDetails, setVisaDetails] = useState(null);
  // const [visaDetail, setVisaDetail]  = useState(null);

  // list of tourism countries
  const topTourismCountries = [
    "France", "Spain", "USA", "Italy", "Turkey", "Mexico", "Germany", "Thailand",
    "United Kingdom", "Japan", "Australia", "China", "India", "Greece", "Brazil", "Indonesia",
    "Portugal", "Vietnam", "Malaysia", "Russia", "Switzerland", "South Africa", "South Korea"
  ];

  // Sample Visa Requirements Data
  const visaRequirementsData = {
    France: {
      "Single": {
        "Self-Employed": [
          "Passport", "Business Registration", "Bank Statements", "Travel Insurance",
          "Proof of Funds", "Invitation Letter", "Visa Fee Receipt"
        ],
        "Salaried": [
          "Passport", "Salary Slips", "Bank Statements", "Travel Insurance",
          "Tax Returns", "Employer Letter", "Visa Fee Receipt"
        ]
      },
      "Married": {
        "Self-Employed": [
          "Passport", "Marriage Certificate", "Business Registration", "Bank Statements",
          "Proof of Funds", "Invitation Letter", "Visa Fee Receipt"
        ],
        "Salaried": [
          "Passport", "Marriage Certificate", "Salary Slips", "Bank Statements",
          "Tax Returns", "Employer Letter", "Visa Fee Receipt"
        ]
      }
    },
    USA: {
      "Single": {
        "Self-Employed": [
          "Passport", "Business Registration", "Bank Statements", "Invitation Letter",
          "Proof of Income", "Visa Fee Receipt"
        ],
        "Salaried": [
          "Passport", "Salary Slips", "Bank Statements", "Invitation Letter",
          "Tax Returns", "Employer Letter", "Visa Fee Receipt"
        ]
      },
      "Married": {
        "Self-Employed": [
          "Passport", "Marriage Certificate", "Business Registration", "Bank Statements",
          "Proof of Income", "Visa Fee Receipt"
        ],
        "Salaried": [
          "Passport", "Marriage Certificate", "Salary Slips", "Bank Statements",
          "Tax Returns", "Employer Letter", "Visa Fee Receipt"
        ]
      }
    }
    // Add more countries and requirements as needed
  };

  // Handle the search input and filter countries
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Filter the countries based on the search query
    const filtered = topTourismCountries.filter(country =>
      country.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCountries(filtered);
  };

  // Handle selecting a country from the suggestions
  const handleSelectCountry = (country) => {
    setSearchQuery(country);
    setSelectedCountry(country);
    setFilteredCountries([]);
    setShowModal(true); // Show the modal when a country is selected
  };

  // Handle closing the country selection modal
  const handleCloseModal = () => {
    setShowModal(false);
  };

  // Handle opening the visa requirements modal after details are submitted
  const handleDetailsSubmit = () => {
    if (!maritalStatus || !employmentStatus) {
      alert("Please select both marital and employment statuses.");
      return;
    }

    // Fetch visa requirements based on the selected country, marital, and employment status
    const countryRequirements = visaRequirementsData[selectedCountry];
    if (countryRequirements) {
      const requirements = countryRequirements[maritalStatus][employmentStatus];
      setVisaDetails(requirements);
      setShowDetailsModal(false); // Close the details modal
      setShowVisaRequirementsModal(true); // Open the visa requirements modal
    }
  };

  // Handle closing the visa requirements modal
  const handleCloseVisaRequirementsModal = () => {
    setShowVisaRequirementsModal(false);
  };

  // Handle opening the marital and employment status modal
  const handleCountryChecklist = () => {
    setShowModal(false);
    setShowDetailsModal(true); // Open second modal for marital and employment details
  };

  // Handle closing the marital and employment status modal
  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center bg-fixed h-[630px]" style={{ backgroundImage: "url('./images/visa.jpg')" }}>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative text-center text-white py-32 px-4">
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:max-w-3xl mx-auto">
            Visa Information: Your Guide to Smooth Travel
          </h1>
          <p className="text-lg mt-4 max-w-xl mx-auto">Discover essential visa details for your dream destinations with our comprehensive, stress-free guides.</p>
          
          {/* Search Bar in Hero Section */}
          <div className="mt-8 text-black relative max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Enter country name..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full py-3 px-6 text-lg border border-gray-300 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
            />
            
            {/* Suggestions List */}
            {searchQuery && filteredCountries.length > 0 && (
              <ul className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-md mt-1 z-10 max-h-48 overflow-y-auto">
                {filteredCountries.map((country, index) => (
                  <li
                    key={index}
                    className="px-6 py-2 text-gray-700 hover:bg-indigo-100 cursor-pointer"
                    onClick={() => handleSelectCountry(country)}
                  >
                    {country}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Modal for Country Details */}
{showModal && selectedCountry && (
  <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out">
    <div className="relative bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full unfold-animation">
      <button
        onClick={handleCloseModal}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 focus:outline-none"
      >
        <span className="text-2xl font-semibold">&times;</span>
      </button>
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">Your Visa Process Made Easy!</h2>
      <p className="text-gray-600 mb-6 text-center">We've gathered all the information you need for your {selectedCountry} visa application. Follow the checklist to get started.</p>
      <div className="flex justify-center">
        <button
          onClick={handleCountryChecklist}
          className="bg-blue-600 text-white py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300"
        >
          {selectedCountry} Checklist
        </button>
      </div>
    </div>
  </div>
)}


      {/* Modal for Marital & Employment Status */}
      {showDetailsModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out">
          <div className="relative bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full unfold-animation">
            <button
              onClick={handleCloseDetailsModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 focus:outline-none"
            >
              <span className="text-2xl font-semibold">&times;</span>
            </button>
            <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">Choose Your Details</h2>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-gray-700">Marital Status:</h3>
              <div className="mt-4 flex justify-center gap-8">
                <button
                  onClick={() => setMaritalStatus("Single")}
                  className={`py-3 px-6 rounded-full text-lg ${maritalStatus === "Single" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                >
                  Single
                </button>
                <button
                  onClick={() => setMaritalStatus("Married")}
                  className={`py-3 px-6 rounded-full text-lg ${maritalStatus === "Married" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                >
                  Married
                </button>
              </div>

              <h3 className="text-lg font-medium text-gray-700 mt-8">Employment Status:</h3>
              <div className="mt-4 flex justify-center gap-8">
                <button
                  onClick={() => setEmploymentStatus("Self-Employed")}
                  className={`py-3 px-6 rounded-full text-lg ${employmentStatus === "Self-Employed" ? "bg-green-600 text-white" : "bg-gray-200"}`}
                >
                  Self-Employed
                </button>
                <button
                  onClick={() => setEmploymentStatus("Salaried")}
                  className={`py-3 px-6 rounded-full text-lg ${employmentStatus === "Salaried" ? "bg-green-600 text-white" : "bg-gray-200"}`}
                >
                  Salaried
                </button>
              </div>

              <div className="mt-8 flex justify-center ">
                <button
                  onClick={handleDetailsSubmit}
                  className="bg-blue-600 text-white py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300"
                >
                  Show Visa Requirements
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Visa Requirements */}
      {showVisaRequirementsModal && visaDetails && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out">
          <div className="relative bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full unfold-animation">
            <button
              onClick={handleCloseVisaRequirementsModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 focus:outline-none"
            >
              <span className="text-2xl font-semibold">&times;</span>
            </button>
            <h2 className="text-2xl font-semibold text-gray-800 text-center mb-4">Visa Requirements for {selectedCountry}</h2>

            {/* Visa Checklist Sections */}
            <div className="mt-4">
              <h5 className="font-semibold text-lg">Identity:</h5>
              <ul>
                {visaDetails.slice(0, 2).map((item, idx) => (
                  <li key={idx} className="text-gray-700">{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h5 className="font-semibold text-lg">Occupation:</h5>
              <ul>
                {visaDetails.slice(2, 4).map((item, idx) => (
                  <li key={idx} className="text-gray-700">{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h5 className="font-semibold text-lg">Financials:</h5>
              <ul>
                {visaDetails.slice(4, 6).map((item, idx) => (
                  <li key={idx} className="text-gray-700">{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h5 className="font-semibold text-lg">Vouchers:</h5>
              <ul>
                {visaDetails.slice(6, 8).map((item, idx) => (
                  <li key={idx} className="text-gray-700">{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h5 className="font-semibold text-lg">Submission:</h5>
              <ul>
                {visaDetails.slice(8).map((item, idx) => (
                  <li key={idx} className="text-gray-700">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Visa Types Section*/}

<section className="py-20 px-8 text-center bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-200">
  <h2 className="text-4xl font-semibold text-gray-800">Choose the Right Visa</h2>
  <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Whether you're traveling for leisure, business, or transit, we have detailed guides to help you apply for the right visa type.</p>
  <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    {/* Visa Type Cards */}
    <motion.div
      className="bg-white shadow-xl rounded-[30px] p-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full h-48 flex items-center justify-center overflow-hidden rounded-md">
        <img src="./images/passport.gif" alt="Tourist Visa Requirements and Information" className="object-contain h-full w-full" />
      </div>
      <h3 className="text-2xl font-semibold mt-6 text-gray-800">Tourist Visa</h3>
      <p className="text-gray-600 mt-3">Learn about the requirements, processing time, and fees for traveling as a tourist.</p>
      <button className="mt-6 bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300">
        Learn More
      </button>
    </motion.div>

    <motion.div
      className="bg-white shadow-xl rounded-[30px] p-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8}}
    >
      <div className="w-full h-48 flex items-center justify-center overflow-hidden rounded-md ">
        <img src="./images/business.gif" alt="Business Visa" className="object-contain h-full w-full" />
      </div>
      <h3 className="text-2xl font-semibold mt-6 text-gray-800">Business Visa</h3>
      <p className="text-gray-600 mt-3">Get details on the necessary documents and requirements for a business trip.</p>
      <button className="mt-6 bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300">
        Learn More
      </button>
    </motion.div>

    <motion.div
      className="bg-white shadow-xl rounded-[30px] p-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full h-48 flex items-center justify-center overflow-hidden rounded-md">
        <img src="./images/transit.gif" alt="Transit Visa" className="object-contain h-full w-full" />
      </div>
      <h3 className="text-2xl font-semibold mt-6 text-gray-800">Transit Visa</h3>
      <p className="text-gray-600 mt-3">Understand the specific transit visa requirements for your layover destinations.</p>
      <button className="mt-6 bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300">
        Learn More
      </button>
    </motion.div>
  </div>
</section>



      {/* Tips and Resources Section */}
      <section className="py-20 px-8 text-center bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-200">
        <h2 className="text-4xl font-semibold text-gray-800">Visa Tips & Resources</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Access essential resources and expert tips to guide you through the visa application process.</p>
        <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white shadow-xl rounded-lg p-8 hover:shadow-2xl transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-gray-800">Visa Application Checklist</h3>
            <p className="text-gray-600 mt-3">Make sure you have everything in order with our downloadable checklist for visa applications.</p>
            <button className="mt-6 bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300">Download Checklist</button>
          </div>
          <div className="bg-white shadow-xl rounded-lg p-8 hover:shadow-2xl transform hover:scale-105 transition duration-300">
            <h3 className="text-2xl font-semibold text-gray-800">Common Visa Questions</h3>
            <p className="text-gray-600 mt-3">Find answers to the most frequently asked questions about visa requirements, processing, and more.</p>
            <Link to="/FAQpage" ><button className="mt-6 bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300">Explore FAQs</button></Link>
          </div>
        </div>
      </section>

    </div>
  );
};
export default VisaPage;
