import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaDollarSign, FaStar, FaHome, FaTimes } from "react-icons/fa";
import { Thailandfeatures, Thailandpackages } from '../../assets/Destination';
import Phone from "../Phone";
const formatPrice = (price) => price.toLocaleString("en-IN");

const ThailandPackages = () => {
  const [filters, setFilters] = useState({
    price: "all",
    rating: "all",
    villaType: "all",
  });



  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const filteredPackages = useMemo(() => {
    return Thailandpackages.filter((pkg) => {
      const { price, rating, roomTypes } = pkg;
      const { price: priceFilter, rating: ratingFilter, villaType } = filters;
      const matchPrice = priceFilter === "all" || (priceFilter === "low" && price < 150000) || (priceFilter === "high" && price >= 150000);
      const matchRating = ratingFilter === "all" || rating >= parseInt(ratingFilter);
      const matchVillaType = villaType === "all" || roomTypes.toLowerCase().includes(villaType.toLowerCase());

      return matchPrice && matchRating && matchVillaType;
    });
  }, [filters, Thailandpackages]);

  const renderStars = (rating) => {
    let stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 17.75l-5.88 3.09 1.12-6.53-4.75-4.64 6.57-.57L12 2l2.95 6.63 6.57.57-4.75 4.64 1.12 6.53L12 17.75z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-5">
        <div className="relative w-full h-96 bg-cover m-1 bg-center rounded-lg "  style={{ backgroundImage: 'url(/images/thailand.jpg)' }}>
          <div className="absolute inset-0 opacity-50 rounded-lg"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white z-10">
            <span className="text-4xl font-extrabold">Explore Our Thailand Packages</span>
            <p className="text-lg font-bold mt-3">Experience the beauty and culture of Thailand with our exclusive packages.</p>
          </div>
        </div>

        {/* Features Section */}
        <div className="relative bg-cover bg-center mt-10 rounded-lg">
          <div className="p-10 rounded-lg">
            <h2 className="text-3xl font-extrabold text-black text-center mb-6">Why Visit Thailand?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Thailandfeatures.map((feature, index) => (
                <div key={index} className="flex flex-col items-center">
                  <img src={feature.image} alt={feature.alt} className="w-[15rem] rounded-lg drop-shadow-2xl h-[10rem] mb-4" />
                  <h3 className="text-xl font-bold mt-4">{feature.title}</h3>
                  <p className="text-gray-600 mt-2">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white w-[900px] m-[auto] p-4 mt-[30px] rounded-full sticky top-0 z-10 shadow-xl mb-8 transition-all duration-300 hover:shadow-2xl">
          <div className="p-2">
            <nav className="text-sm font-medium">
              <ol className="flex space-x-2">
                <li>
                  <Link to="/" className="text-gray-500 hover:text-black">Home</Link>
                </li>
                <li>
                  <span className="text-gray-400">/</span>
                </li>
                <li>
                  <span className="text-gray-500">Thailand</span>
                </li>
              </ol>
            </nav>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center">
              <FaDollarSign className="text-green-500 text-lg mr-2" />
              <label className="text-sm text-gray-600 mr-2">Price</label>
              <select
                name="price"
                value={filters.price}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-lg p-2 text-center transition-all duration-200"
              >
                <option value="all">All</option>
                <option value="low">Below ₹250,000</option>
                <option value="high">₹250,000 and above</option>
              </select>
            </div>
            <div className="flex items-center">
              <FaStar className="text-yellow-400 text-lg mr-2" />
              <label className="text-sm text-gray-600 mr-2">Rating</label>
              <select
                name="rating"
                value={filters.rating}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-lg p-2 text-center transition-all duration-200"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
              </select>
            </div>
            <div className="flex items-center">
              <FaHome className="text-blue-500 text-lg mr-2" />
              <label className="text-sm text-gray-600 mr-2">Villa Type</label>
              <select
                name="villaType"
                value={filters.villaType}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-lg p-2 text-center transition-all duration-200"
              >
                <option value="all">All</option>
                <option value="Beachfront Villa">Beachfront Villa</option>
                <option value="Ocean View Villa">Ocean View Villa</option>
                <option value="Adventure Bungalow">Adventure Bungalow</option>
              </select>
            </div>
          </div>
        </div>
{/* Packages List */}
               <div className="grid grid-cols-1 py-[50px] sm:grid-cols-2 lg:grid-cols-3 gap-8">
                 {filteredPackages.map((pkg, index) => (
                   <div
                     key={index}
                     className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105"
                   >
                     {/* Image Section */}
                     <div className="relative">
                     <img
                       src={pkg.image}
                       alt={` ${pkg.name}`}
                       onError={(e) => (e.target.src = "/images/default.jpg")}
                       className="w-full h-52 md:h-60 object-cover rounded-t-lg"loading="lazy"
                     />
       
                      </div>
       
                      
       
                     {/* Details Section */}
                     <div className="p-4 flex flex-col justify-between">
                       {/* Title and Room Types */}
                       <h2 className="text-xl font-semibold text-gray-800">{pkg.name}</h2>
                       <p className="text-sm text-gray-600 mt-2">{pkg.roomTypes}</p>
       
                       {/* Rating */}
                       <div className="flex items-center mt-2">
                         {renderStars(pkg.rating)}
                         <span className="ml-2 text-sm text-gray-600">({pkg.rating}/5)</span>
                       </div>
       
                       {/* Tags */}
                       <div className="flex flex-wrap mt-3">
                         {pkg.tags.map((tag, tagIndex) => (
                           <span
                             key={tagIndex}
                             className="bg-blue-100 text-blue-600 text-xs font-semibold rounded-full px-3 py-1 mr-2 mb-2"
                           >
                             {tag}
                           </span>
                         ))}
                       </div>
       
                       {/* Price and Night Stay */}
                       <p className="text-lg font-semibold text-gray-800 mt-4">
                          ₹{formatPrice(pkg.price)} <span className="text-sm text-gray-600">/ couple</span>
                        </p>
       
                       <p className="text-sm text-gray-600 mt-1">{pkg.nights}</p>
       
                       {/* Includes Section */}
                       <p className="text-sm text-gray-600 mt-3">INCLUDES: {pkg.includes}</p>
       
                       {/* Button */}
                       <div className="mt-5">
                         <Link to
                           ="/book-now"
                           className="bg-green-500 text-white text-sm font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-green-600 transition duration-300"
                         >
                           Book Now
                         </Link>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
         {/* Call Us Sticky GIF */}
         <Phone/>
       
         
       </div>
         );
       };
       
       export default ThailandPackages;
       
