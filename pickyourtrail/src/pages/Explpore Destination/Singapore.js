import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaDollarSign, FaStar, FaHome, FaTimes } from "react-icons/fa";
const formatPrice = (price) => price.toLocaleString("en-IN");

const SingaporePackages = () => {
  const [filters, setFilters] = useState({
    price: "all",
    rating: "all",
    villaType: "all",
  });

  const [isPopupVisible, setPopupVisible] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setPopupVisible(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  const togglePopup = () => {
    setPopupVisible(!isPopupVisible);
    setConfirmationMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const message = e.target.message.value;

    if (!name || !email || !phone || !message) {
      alert("Please fill out all fields.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    setConfirmationMessage(`Thank you, ${name}! We will reach out to you within 24 hours.`);

    setTimeout(() => {
      setConfirmationMessage("");
      setPopupVisible(false);
    }, 2000);
  };

  const packages = [
    {
      name: "Singapore City Highlights",
      rating: 5,
      roomTypes: "Luxury Hotel, City View",
      nights: "5 Days / 4 Nights",
      tags: ["Culture", "City Tour", "Family"],
      includes: "Accommodation, Guided City Tour, Breakfast",
      price: 120000,
      image: "/images/Singapore/singapore7.jpg",
    },
    {
      name: "Sentosa Island Adventure",
      rating: 5,
      roomTypes: "Resort, Ocean View",
      nights: "3 Days / 2 Nights",
      tags: ["Adventure", "Relaxation", "Nature"],
      includes: "Accommodation, Sentosa Attractions Pass, Meals",
      price: 150000,
      image: "/images/Singapore/singapore8.jpg",
    },
    {
      name: "Gardens by the Bay & Marina Bay Sands",
      rating: 4,
      roomTypes: "City Hotel, Premium Suite",
      nights: "4 Days / 3 Nights",
      tags: ["Luxury", "Culture", "Landmarks"],
      includes: "Accommodation, Entry Tickets, Breakfast",
      price: 140000,
      image: "/images/Singapore/singapore9.jpg",
    },
    {
      name: "Universal Studios & Wildlife Parks",
      rating: 5,
      roomTypes: "Theme Park Hotel, Family Suite",
      nights: "5 Days / 4 Nights",
      tags: ["Adventure", "Family", "Entertainment"],
      includes: "Accommodation, Park Tickets, Meals",
      price: 170000,
      image: "/images/Singapore/singapore10.jpg",
    },
    {
      name: "Singapore River Cruise & Chinatown",
      rating: 4,
      roomTypes: "Boutique Hotel, Riverside View",
      nights: "3 Days / 2 Nights",
      tags: ["Culture", "Relaxation", "History"],
      includes: "Accommodation, River Cruise, Breakfast",
      price: 130000,
      image: "/images/Singapore/singapore11.jpg",
    },
  ];

  const features = [
    {
      title: "Iconic Landmarks",
      description: "Explore Marina Bay Sands, Merlion Park, and Gardens by the Bay.",
      image: "/images/Singapore/singapore1.jpg",
      alt: "Iconic Landmarks",
    },
    {
      title: "Cultural Diversity",
      description: "Experience the unique blend of cultures in Chinatown and Little India.",
      image: "/images/Singapore/singapore2.jpg",
      alt: "Cultural Diversity",
    },
    {
      title: "Thrilling Attractions",
      description: "Enjoy the rides and shows at Universal Studios Singapore.",
      image: "/images/Singapore/singapore3.jpg",
      alt: "Thrilling Attractions",
    },
    {
      title: "Stunning Nightlife",
      description: "Witness the dazzling lights of Singapore's skyline and Clarke Quay.",
      image: "/images/Singapore/singapore4.jpg",
      alt: "Stunning Nightlife",
    },
    {
      title: "Lush Green Spaces",
      description: "Relax at the Botanic Gardens and Sentosa Island's beaches.",
      image: "/images/Singapore/singapore5.jpg",
      alt: "Lush Green Spaces",
    },
    {
      title: "Culinary Delights",
      description: "Savor local delicacies like Chili Crab, Laksa, and Hainanese Chicken Rice.",
      image: "/images/Singapore/singapore6.jpeg",
      alt: "Culinary Delights",
    },
  ];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      const { price, rating, roomTypes } = pkg;
      const { price: priceFilter, rating: ratingFilter, villaType } = filters;
      const matchPrice =
        priceFilter === "all" ||
        (priceFilter === "low" && price < 150000) ||
        (priceFilter === "high" && price >= 150000);
      const matchRating = ratingFilter === "all" || rating >= parseInt(ratingFilter);
      const matchVillaType = villaType === "all" || roomTypes.toLowerCase().includes(villaType.toLowerCase());

      return matchPrice && matchRating && matchVillaType;
    });
  }, [filters, packages]);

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
        <div
          className="relative w-full h-96 bg-cover m-1 bg-center rounded-lg"
          style={{ backgroundImage: 'url(/images/Singapore/singapore.jpg)' }}
        >
          <div className="absolute inset-0 opacity-50 rounded-lg"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white z-10">
            <span className="text-4xl font-extrabold">Explore Our Singapore Packages</span>
            <p className="text-lg font-bold mt-3">Discover the magic of Singapore with our exclusive travel packages.</p>
          </div>
        </div>

        <div className="relative bg-cover bg-center mt-10 rounded-lg">
          <div className="p-10 rounded-lg">
            <h2 className="text-3xl font-extrabold text-black text-center mb-6">Why Visit Singapore?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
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
                <option value="low">Below ₹150,000</option>
                <option value="high">₹150,000 and above</option>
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
                {packages.map((pkg, index) => (
                <option className="w-[80px] overflow-hidden" key={index} value={pkg.roomTypes.split(',')[0]}>{pkg.roomTypes.split(',')[0]}</option>
                ))}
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
         <div className="fixed bottom-4  left-0 z-10">
               <button onClick={togglePopup} className="flex items-center justify-center">
                 <img
                   src="/images/cal_ce87.gif"
                   alt="Call Us"
                   className="w-20 bg-green-200 rounded-full h-30 "
                 />
               </button>
             </div>
       
             {/* Popup */}
             {isPopupVisible && (
               <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
                 <div className="bg-white w-11/12 max-w-4xl p-6 rounded-lg shadow-lg flex relative unfold-animation">
                   {/* Left Side - GIF */}
                   <div className="w-1/2 flex items-center justify-center">
                     <div className="overflow-hidden w-full h-[354px] mb-[8rem]">
                       <img
                         src="/images/support.gif"
                         alt="Call Us"
                         className="w-[29rem] h-[28rem] object-contain"
                       />
                     </div>
                   </div>
       
                   {/* Right Side - Form */}
                   <div className="w-1/2  pl-6">
                     <h2 className="text-xl font-semibold text-gray-800">Inquiry Now</h2>
       
                     {!confirmationMessage ? (
         <form onSubmit={handleSubmit}>
           <div className="mt-4">
             <label htmlFor="name" className="block text-sm font-medium text-gray-600">
               Your Name
             </label>
             <input
               id="name"
               name="name"
               type="text"
               placeholder="Enter your name"
               className="w-full p-2 mt-1 border border-gray-300 rounded-lg"
             />
           </div>
       
           <div className="mt-4">
             <label htmlFor="email" className="block text-sm font-medium text-gray-600">
               Your Email
             </label>
             <input
               id="email"
               name="email"
               type="email"
               placeholder="Enter your email"
               className="w-full p-2 mt-1 border border-gray-300 rounded-lg"
             />
           </div>
       
           <div className="mt-4">
             <label htmlFor="phone" className="block text-sm font-medium text-gray-600">
               Your Phone Number
             </label>
             <input
               id="phone"
               name="phone"
               type="text"
               placeholder="Enter your phone number"
               className="w-full p-2 mt-1 border border-gray-300 rounded-lg"
             />
           </div>
       
           <div className="mt-4">
             <label htmlFor="message" className="block text-sm font-medium text-gray-600">
               Your Message
             </label>
             <textarea
               id="message"
               name="message"
               rows="4"
               placeholder="Write your message"
               className="w-full p-2 mt-1 border border-gray-300 rounded-lg"
             ></textarea>
           </div>
       
           <div className="mt-6 flex justify-center">
             <button
               type="submit"
               className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition duration-300"
             >
               Submit
             </button>
           </div>
         </form>
       ) : (
         <div className="flex flex-col justify-center items-center h-full">
           <p className="text-lg font-semibold text-gray-800 text-center">
             {confirmationMessage}
           </p>
         </div>
       )}
       
                   </div>
       
                   {/* Close X Button */}
                   <button
                     onClick={togglePopup}
                     className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                   >
                     <FaTimes size={24} />
                   </button>
                 </div>
               </div>
             )}
       
         
       </div>
         );
       };
       
       export default  SingaporePackages;
       
