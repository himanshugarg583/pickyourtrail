import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import './Herosection.css'
import 'font-awesome/css/font-awesome.min.css';
import { FaGoogle, FaFacebookF, FaEye, FaEyeSlash, FaTimes, FaUserCircle } from 'react-icons/fa';
  const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(true);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState(""); // To display error messages
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Manage logged-in state
  const [userName, setUserName] = useState(""); // Store user's name after login/signup

  // Check localStorage for logged-in state on component mount
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser && storedUser.isLoggedIn) {
      setIsLoggedIn(true);
      setUserName(storedUser.name);
    }
  }, []);

    // Open the modal
    const handleOpenLoginModal = () => {
      setIsLoginOpen(true);
      setErrorMessage(""); // Clear any previous errors when opening the modal
    };

  const handleCloseLoginModal = () => {
    setIsLoginOpen(false);
    // setIsSignup(true);  // Reset to login form when closing
    setErrorMessage(""); // Clear error on close
  };

  const toggleForm = () => {
    setIsSignup(!isSignup);  // Toggle between login and signup
    setErrorMessage(""); // Clear error when switching forms
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    // Get the user data stored in localStorage
    const userData = JSON.parse(localStorage.getItem("user"));
    
    if (userData && userData.email === email && userData.password === password) {
      setErrorMessage(""); // Clear any previous errors
      setIsLoggedIn(true); // Set the user as logged in
      setUserName(userData.name.split(" ")[0]); // Store only the first name
      alert("Login successful!");

      // Save login status in localStorage
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ isLoggedIn: true, name: userData.name })
      );
      // Proceed to the next step after successful login
      // You can redirect or update state here
      handleCloseLoginModal()
    } else {
      setErrorMessage("Invalid email or password. Please try again.");
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target["confirm-password"].value;

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match!");
      return;
    }

    // Store the user data in localStorage
    const userData = { name, email, password };
    localStorage.setItem("user", JSON.stringify(userData));

    setErrorMessage(""); // Clear any previous errors
    alert("Signup successful!");
    setIsSignup(false); // Switch to the login form after successful signup
  };

  // Debounce effect for handling search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim().toLowerCase());
    }, 300); // Delay 300ms for debounce
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Enhanced search logic
  useEffect(() => {
    if (debouncedQuery) {
      // Combine all the package lists into one array
      const allPackages = [
        ...destinations,
        ...holidayPackages,
        ...honeymoonPackages,
        ...exclusivePackages
      ];

      const results = allPackages.filter((packageItem) => {
        // Check if the package name starts with the query string (case-insensitive)
        return packageItem.name.toLowerCase().startsWith(debouncedQuery);
      });
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [debouncedQuery]);



  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const [isDestinationHovered, setIsDestinationHovered] = useState(false);
  const [isPackageHovered, setIsPackageHovered] = useState(false);
  const [isHoneymoonHovered, setIsHoneymoonHovered] = useState(false);
  const [isExclusiveHovered, setIsExclusiveHovered] = useState(false);

  const destinations = [
    { name: "Maldives", tag: "HONEYMOON", link: "/Maldives" },
    { name: "Bali", tag: "TRENDING", link: "/Bali" },
    { name: "Thailand", tag: "BUDGET", link: "/Thailand" },
    { name: "Abu Dhabi", tag: "POPULAR", link: "/Abudhabi" },
    { name: "Europe", tag: "IN SEASON", link: "/Europe" },
    { name: "Dubai", tag: "", link: "/Dubai" },
    { name: "Vietnam", tag: "", link: "/Vietnam" },
    { name: "Singapore", tag: "", link: "/Singapore" },
    { name: "Turkey", tag: "", link: "/Turkey" },
    { name: "Greece", tag: "", link: "/greece" },
    { name: "Switzerland", tag: "", link: "/Switzerland" },
    { name: "Sri Lanka", tag: "", link: "/SriLanka" },
    { name: "Mauritius", tag: "", link: "/Mauritius" },
    { name: "Azerbaijan", tag: "", link: "/Azerbaijan" },
    { name: "Italy", tag: "", link: "/Italy" },
    { name: "New Zealand", tag: "", link: "/NewZealand" },
    { name: "Australia", tag: "", link: "/Australia" },
    { name: "Spain", tag: "", link: "/Spain" },
  ];

  const holidayPackages = [
    { name: "Maldives Packages", link: "/Maldives" },
    { name: "Bali Packages", link: "/Bali" },
    { name: "Thailand Packages", link: "/Thailand" },
    { name: "Dubai Packages", link: "#dubai-packages" },
    { name: "Abu Dhabi Packages", link: "/Abudhabi" },
    { name: "Yas Island Packages", link: "#yas-island-packages" },
    { name: "Singapore Packages", link: "/Singapore" },
    { name: "Vietnam Packages", link: "/Vietnam" },
    { name: "Europe Packages", link: "/Europe" },
    { name: "Australia Packages", link: "#australia-packages" },
    { name: "New Zealand Packages", link: "#new-zealand-packages" },
    { name: "Sri Lanka Packages", link: "#sri-lanka-packages" },
    { name: "Mauritius Packages", link: "/Mauritius" },
    { name: "South Africa Packages", link: "#south-africa-packages" },
    { name: "Greece Packages", link: "/Greece" },
    { name: "Turkey Packages", link: "#turkey-packages" },
    { name: "UK Packages", link: "#uk-packages" },
    { name: "France Packages", link: "#france-packages" },
    { name: "Switzerland Packages", link: "/Switzerland" },
    { name: "Italy Packages", link: "#italy-packages" },
    { name: "Spain Packages", link: "#spain-packages" },
    { name: "USA Packages", link: "#usa-packages" },
  ];

  const honeymoonPackages = [
    { name: "Maldives Honeymoon Packages", link: "/maldives-honeymoon" },
    { name: "Bali Honeymoon Packages", link: "/bali-honeymoon" },
    { name: "Thailand Honeymoon Packages", link: "/thailand-honeymoon" },
    { name: "Dubai Honeymoon Packages", link: "/dubai-honeymoon" },
    { name: "Singapore Honeymoon Packages", link: "/singapore-honeymoon" },
    { name: "Vietnam Honeymoon Packages", link: "/vietnam-honeymoon" },
    { name: "Europe Honeymoon Packages", link: "/europe-honeymoon" },
    { name: "Australia Honeymoon Packages", link: "/australia-honeymoon" },
    { name: "New Zealand Honeymoon Packages", link: "/new-zealand-honeymoon" },
    { name: "Sri Lanka Honeymoon Packages", link: "/sri-lanka-honeymoon" },
    { name: "Mauritius Honeymoon Packages", link: "/mauritius-honeymoon" },
    { name: "South Africa Honeymoon Packages", link: "/south-africa-honeymoon" },
    { name: "Greece Honeymoon Packages", link: "/greece-honeymoon" },
    { name: "Turkey Honeymoon Packages", link: "/turkey-honeymoon" },
    { name: "UK Honeymoon Packages", link: "/uk-honeymoon" },
    { name: "France Honeymoon Packages", link: "/france-honeymoon" },
    { name: "Switzerland Honeymoon Packages", link: "/switzerland-honeymoon" },
    { name: "Italy Honeymoon Packages", link: "/italy-honeymoon" },
    { name: "Spain Honeymoon Packages", link: "/spain-honeymoon" },
  ];

  const exclusivePackages = [
    { name: "Packages from Chennai", link: "/Chennai" },
    { name: "Packages from Mumbai", link: "/Mumbai" },
    { name: "Packages from Delhi", link: "/Delhi" },
    { name: "Packages from Bangalore", link: "/Bangalore" },
    { name: "Packages from Pune", link: "/pune" },
    { name: "Packages from Ahmedabad", link: "/Ahmedabad" },
    { name: "Packages from Kolkata", link: "/Kolkata" },
    { name: "Packages from Kochi", link: "/Kochi" },
    { name: "Packages from Hyderabad", link: "/Hyderabad" },
    { name: "International Tour Packages", link: "/International-tour" },
    { name: "International Honeymoon Packages", link: "/International-honeymoon" },
    { name: "Family Packages", link: "/Family-packages" },
    { name: "Luxury Packages", link: "/Luxury-packages" },
    { name: "Budget Packages", link: "/Budget-packages" },
    { name: "International Packages under 30K", link: "/International-under-30k" },
    { name: "International Packages under 40K", link: "/International-under-40k" },
    { name: "International Packages under 50K", link: "/International-under-50k" },
    { name: "International Packages under 75K", link: "/International-under-75k" },
    { name: "International Packages under 3lakhs", link: "/International-under-3lakhs" },
    { name: "International Honeymoon under 50K", link: "/Honeymoon-under-50k" },
    { name: "International Honeymoon under 1lakh", link: "/Honeymoon-under-1lakh" },
    { name: "International Honeymoon under 2lakhs", link: "/Honeymoon-under-2lakhs" },
  ];
  

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown")) {
        setIsDestinationHovered(false);
        setIsPackageHovered(false);
        setIsHoneymoonHovered(false);
        setIsExclusiveHovered(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    
    <div className=" relative text-white h-screen">
      {/* Background Image Animation */}
      <div className="absolute  top-0 left-0 w-full h-full bg-cover bg-center animate-carousel bg-fixed">
        <div className="overlay absolute top-0 left-0 w-full h-full z-[-1] opacity-40"></div>
        <div className="flex flex-col items-center justify-center h-full px-8 text-center">
        <h1 className="text-4xl text-white md:text-6xl font-bold mb-4">
          Welcome to <span className="text-yellow-300">HolidayWaale!</span>
        </h1>
        <p className="text-lg md:text-2xl mb-6">
          Discover the best solutions tailored for you.
        </p>
        {/* Search Bar */}
        <div className="relative w-full max-w-2xl mt-6">
            <div className="flex items-center bg-white rounded-full shadow-md overflow-hidden">
              <input
                type="text"
                className="w-full px-6 py-3 text-gray-800 focus:outline-none"
                placeholder="Search for destinations, activities, or packages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                onClick={() => setDebouncedQuery(searchQuery.trim().toLowerCase())}
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 font-semibold hover:from-blue-600 hover:to-blue-800 transition-all"
              >
                <i className="fa fa-search"></i> Search
              </button>
            </div>
          </div>
          {/* Display Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-6 p-4 rounded-lg shadow-lg max-w-2xl backdrop-blur-md bg-black/50">
              <h3 className="text-lg font-semibold mb-2">Search Results:</h3>
              <ul className="flex flex-wrap w-[100%] gap-2">
                {searchResults.map((result, index) => (
                  <li key={index} className="text-[14px] hover:text-blue-400 w-[150px]">
                    <a href={result.link}>{result.name}  {result.tag}</a>
                  </li>
                ))} 
              </ul>
            </div>
          )}
          {debouncedQuery && searchResults.length === 0 && (
            <div className="mt-6 bg-gray-800 text-white p-4  rounded-lg shadow-lg max-w-2xl">
              <p className="text-lg">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>
      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-4">
        <div className="text-2xl bg-gradient-to-r from-yellow-200 via-white to-yellow-200 bg-clip-text text-transparent font-bold">
          HolidayWaale
        </div>
        <ul className="hidden md:flex w-[50rem] space-x-8">
          {/* Explore Destination Dropdown */}
          <li
            className="relative group dropdown"
            onMouseEnter={() => setIsDestinationHovered(true)}
            onMouseLeave={() => setIsDestinationHovered(false)}
          >
            <a href="#" className="hover:text-gray-300">
              Explore Destination
            </a>
            {isDestinationHovered && (
              <div className="absolute top-full left-[-10rem] w-[31rem] bg-gray-800 text-white p-2 rounded-lg shadow-lg flex flex-wrap gap-1 z-50">
                {destinations.map((destination, index) => (
                  <div key={index} className="w-[150px] space-x-2">
                    <a
                      href={destination.link}
                      className="font-semibold text-[14px] hover:text-red-400"
                    >
                      {destination.name}
                    </a>
                    {destination.tag && (
                      <span className="text-xs text-[#FFD700] font-semibold p-1 bg-gradient-to-r from-[#111827] via-[#3c4e72] to-[#091631] rounded-full">
                        {destination.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 transition-all duration-500 group-hover:scale-x-100"></span>
          </li>

          {/* Holiday Packages Dropdown */}
          <li
            className="relative group dropdown"
            onMouseEnter={() => setIsPackageHovered(true)}
            onMouseLeave={() => setIsPackageHovered(false)}
          >
            <a href="#holiday-package" className="hover:text-gray-300">
              Holiday Package
            </a>
            {isPackageHovered && (
              <div className="absolute top-full left-[-10rem] w-[40rem] bg-gray-800 text-white p-2 rounded-lg shadow-lg flex flex-wrap gap-1">
                {holidayPackages.map((pkg, index) => (
                  <div key={index} className="w-[12rem] space-x-2">
                    <a
                      href={pkg.link}
                      className="font-semibold text-[14px] hover:text-red-400"
                    >
                      {pkg.name}
                    </a>
                  </div>
                ))}
              </div>
            )}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 transition-all duration-300 group-hover:scale-x-100"></span>
          </li>

          {/* Honeymoon Gateway Dropdown */}
          <li
            className="relative group dropdown"
            onMouseEnter={() => setIsHoneymoonHovered(true)}
            onMouseLeave={() => setIsHoneymoonHovered(false)}
          >
            <a href="#honeymoon-gateway" className="hover:text-gray-300">
              Honeymoon Gateway
            </a>
            {isHoneymoonHovered && (
              <div className="absolute top-full left-[-30rem] w-[60rem] bg-gray-800 text-white p-2 rounded-lg shadow-lg flex flex-wrap gap-1">
                {honeymoonPackages.map((pkg, index) => (
                  <div key={index} className="w-[18rem] space-x-2">
                    <a
                      href={pkg.link}
                      className="font-semibold text-[14px] hover:text-red-400"
                    >
                      {pkg.name}
                    </a>
                  </div>
                ))}
              </div>
            )}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 transition-all duration-300 group-hover:scale-x-100"></span>
          </li>

          {/* Exclusive Packages Dropdown */}
          <li
            className="relative group dropdown"
            onMouseEnter={() => setIsExclusiveHovered(true)}
            onMouseLeave={() => setIsExclusiveHovered(false)}
          >
            <a href="#exclusive-packages" className="hover:text-gray-300">
              Exclusive Packages
            </a>
            {isExclusiveHovered && (
              <div className="absolute top-full left-[-40rem] w-[58rem] bg-gray-800 text-white p-2 rounded-lg shadow-lg flex flex-wrap gap-1">
                {exclusivePackages.map((pkg, index) => (
                  <div key={index} className="w-[18rem] space-x-2">
                    <a
                      href={pkg.link}
                      className="font-semibold text-[14px] hover:text-red-400"
                    >
                      {pkg.name}
                    </a>
                  </div>
                ))}
              </div>
            )}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 scale-x-0 transition-all duration-300 group-hover:scale-x-100"></span>
          </li>
          <li className="relative group pt-1" onMouseEnter={toggleMenu} onMouseLeave={toggleMenu}>
            <Link to="#" className="flex items-center hover:text-gray-300">
              <i className="fa fa-ellipsis-h text-2xl"></i>
            </Link>
            {isMenuOpen && (
              <div className="absolute top-full left-[-5rem] w-40 bg-gray-800 text-white p-2 rounded-lg shadow-lg">
               <Link to="/testimonialpage" className="block p-2 hover:text-red-400">Testimonial</Link>
                <Link to="/Visa" className="block p-2 hover:text-red-400">Visa</Link>
                <Link to="/FAQpage" className="block p-2 hover:text-red-400">FAQ</Link>
                <Link to="/FAQpage" className="block p-2 hover:text-red-400">Contact Us</Link>
                <Link to="/Blogpage" className="block p-2 hover:text-red-400">Blog</Link>
                <Link to="/AboutUs" className="block p-2 hover:text-red-400">About Us</Link>
                {/* <a href="#careers" className="block p-2 hover:text-red-400">Careers</a> */}
              </div>
            )}
          </li> 
          <li>
          {isLoggedIn ? (
        <div className="flex items-center space-x-2">
          <FaUserCircle className="text-3xl text-white" />
          <span className="text-white text-lg font-semibold">{userName.split(" ")[0]}</span>
        </div>
      ) : (
        <button
          onClick={handleOpenLoginModal}
          className="bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg px-6 py-3 font-semibold hover:from-blue-600 hover:to-blue-800 transition-all"
        >
          Login
        </button>
      )}
    </li>
        </ul>
      </nav>
    
    
    

      {/* Login/Signup Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black mt-4 bg-opacity-50 z-50 flex justify-center items-center">
          <div className="backdrop-blur-md bg-black/50 p-8 rounded-lg shadow-lg w-[400px] relative">
            {/* Close Button (X) */}
            <button
              onClick={handleCloseLoginModal}
              className="absolute top-2 right-2 text-white text-2xl"
            >
              <FaTimes />
            </button>
            <h2 className="text-2xl text-white mb-4">{isSignup ? "Sign Up" : "Login"}</h2>
            {errorMessage && <p className="text-red-500 text-sm mb-4">{errorMessage}</p>}
            <form onSubmit={isSignup ? handleSignupSubmit : handleLoginSubmit}>
              {/* Name Field (for signup only) */}
              {isSignup && (
                <div className="mb-4">
                  <label htmlFor="name" className="block text-gray-400">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg"
                    placeholder="Enter your name"
                    required
                  />
                </div>
              )}
              
              {/* Email Field */}
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-400">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg"
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              {/* Password Field */}
              <div className="mb-4 relative">
                <label htmlFor="password" className="block text-gray-400">
                  Password
                </label>
                <input
                  type={passwordVisible ? "text" : "password"}
                  id="password"
                  className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-9 text-gray-500"
                >
                  {passwordVisible ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* For Signup: Confirm Password */}
              {isSignup && (
                <div className="mb-4 relative">
                  <label htmlFor="confirm-password" className="block text-gray-400">
                    Confirm Password
                  </label>
                  <input
                    type={confirmPasswordVisible ? "text" : "password"}
                    id="confirm-password"
                    className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg"
                    placeholder="Confirm your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                    className="absolute right-3 top-9 text-gray-500"
                  >
                    {confirmPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg py-2 mt-4 hover:from-blue-600 hover:to-blue-800 transition-all"
              >
                {isSignup ? "Sign Up" : "Login"}
              </button>
            </form>

            

            {/* Toggle between Login and Sign Up */}
            <p className="text-white mt-4 text-center">
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <span
                onClick={toggleForm}
                className="text-blue-400 cursor-pointer"
              >
                {isSignup ? "Login" : "Sign Up"}
              </span>
            </p>
            <div className="flex justify-center mt-1 space-x-4">
                <button className="text-white bg-blue-600 p-2 rounded-full">
                  <FaFacebookF />
                </button>
                <button className="text-white bg-red-600 p-2 rounded-full">
                  <FaGoogle />
                </button>
                
              </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;