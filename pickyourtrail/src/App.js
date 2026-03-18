import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Award from './components/Award';
import HeroSection from "./components/HeroSection";
import PopularDestinations from "./components/PopularDestinations";
import TrendingOffers from "./components/TrendingOffers";
import Deals from "./components/Deals";
import Feedback from "./components/Feedback";
import ViewPackages from "./components/ViewPackages";
import ExploreEurope from "./components/ExploreEurope";
import UniqueExperiences from './components/UniqueExperiences';
import TravelStyle from './components/TravelStyle';
import VisaFreeDestinations from './components/VisaFreeDestinations';
import Oceania from './components/Oceania';
import Fluid from './components/Fluid';
import YesTrip from './components/YesTrip';
import Exploration from './components/Exploration';
import MiddleEast from './components/MiddleEast';
import UnitedState from './components/UnitedState';
import More from './components/More';
import Budget from './components/Budget';
import SouthEast from './components/SouthEast';
import Scandinavia from './components/Scandinavia';
import BoardPartner from './components/BoardPartner';
import Guides from './components/Guides';
import PressSay from './components/PressSay';
import ExplorePackage from './components/ExplorePackage';
import Footer from './components/Footer';
import TestimonialPage from './pages/TestimonialPage';  // Import the new page
import FAQpage from './pages/FAQpages';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import Blogpage from './pages/Blogpage';
import Visa from './pages/Visa';
    //  explore destination
import Maldives from './pages/Explpore Destination/Maldives'
import Bali from './pages/Explpore Destination/Bali'
import Thailand from './pages/Explpore Destination/Thailand';
import Abudhabi from './pages/Explpore Destination/Abudhabi';
import Europe from './pages/Explpore Destination/Europe';
import Vietnam from './pages/Explpore Destination/Vietnam';
import Singapore from './pages/Explpore Destination/Singapore';
import Greece from './pages/Explpore Destination/Greece';
import Switzerland from './pages/Explpore Destination/Switzerland';
import Mauritius from './pages/Explpore Destination/Mauritius'
import Azerbaijan from './pages/Explpore Destination/Azerbaijan';
import Dubai from './pages/Explpore Destination/Dubai';
import Turkey from './pages/Explpore Destination/Turkey';
import SriLanka from './pages/Explpore Destination/SriLanka';
import Italy from './pages/Explpore Destination/Italy';
import Spain from './pages/Explpore Destination/Spain';
import NewZealand from './pages/Explpore Destination/NewZealand';
import Australia from './pages/Explpore Destination/Australia';
import Chennai from './pages/Explpore Destination/Chennai';
import Kochi from './pages/Explpore Destination/Kochi';
import Mumbai from './pages/Explpore Destination/Mumbai';
import Delhi from './pages/Explpore Destination/Delhi';
import Bangalore from './pages/Explpore Destination/Bangalore';
import Pune from './pages/Explpore Destination/Pune';
import Ahmedabad from './pages/Explpore Destination/Ahmedabad';
import Kolkata from './pages/Explpore Destination/Kolkata';
import Hyderabad from './pages/Explpore Destination/Hyderabad';
import InternationalTour from './pages/Explpore Destination/InternationalTour';
import InternationalHoneymoon from './pages/Explpore Destination/InternationalHoneymoon';
import FamilyPackages from './pages/Explpore Destination/FamilyPackages';
import LuxuryPackages from './pages/Explpore Destination/LuxuryPackages';
import BudgetPackages from './pages/Explpore Destination/BudgetPackages';
import InternationalPackagesunder30K from './pages/Explpore Destination/InternationalPackagesunder30K';
import InternationalPackagesunder40K from './pages/Explpore Destination/InternationalPackagesunder40K';
import InternationalPackagesunder50K from './pages/Explpore Destination/InternationalPackagesunder50K';
import InternationalPackagesunder75K from './pages/Explpore Destination/InternationalPackagesunder75K';
import InternationalPackagesunder3lakhs from './pages/Explpore Destination/InternationalPackagesunder3lakhs';
import InternationalHoneymoonunder50K from './pages/Explpore Destination/InternationalHoneymoonunder50K';
import InternationalHoneymoonUnder1lakh from './pages/Explpore Destination/InternationalHoneymoonunder1lakh';
import InternationalHoneymoonunder2lakhs from './pages/Explpore Destination/InternationalHoneymoonunder2lakhs';
// Honeymoon Gateway
import SpainHoneymoonPackages from './pages/Honeymoon Gateway/SpainHoneymoonPackages';
import ItalyHoneymoonPackages from './pages/Honeymoon Gateway/ItalyHoneymoonPackages';
import SwitzerlandHoneymoonPackages from './pages/Honeymoon Gateway/SwitzerlandHoneymoonPackages';
import FranceHoneymoonPackages from './pages/Honeymoon Gateway/FranceHoneymoonPackages';



function App() {
  const [showPopup, setShowPopup] = useState(false);
  
  // useEffect(() => {
  //   // Set a timer to show the popup after 15 seconds
  //   const timer = setTimeout(() => {
  //     setShowPopup(true);
  //   }, 15000);

    // Cleanup the timer on component unmount
  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <Router>
      <div className="App">
        {/* Popup */}
        {showPopup && (
          <div
            className="fixed top-0 left-0 w-full h-full bg-white/30 backdrop-blur-md flex items-center justify-center z-50"
            style={{ animation: "fadeIn 0.5s" }}
          >
            <div className="text-center bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Important Information</h2>
              <p className="mb-4 animate-typewriter">Packages are currently being created! For more information, please contact us:</p>
              <ul className="mb-4 text-lg">
                <li>Email: <a href="mailto:support@holidaywalle.com" className="text-blue-500">holidaywaale@gmail.com</a></li>
                <li>Mobile: <span className="text-blue-500">+91-9252128783</span></li>
              </ul>
              <p className="text-sm">Thank you for your patience!</p>
            </div>
          </div>
        )}

        {/* Routes */}
        <Routes>
          {/* Main Page */}
          <Route
            path="/"
            element={
              <>
                <Award />
                <HeroSection />
                <PopularDestinations />
                <TrendingOffers />
                <Deals />
                <Feedback />
                <ViewPackages />
                <ExploreEurope />
                <UniqueExperiences />
                <TravelStyle />
                <VisaFreeDestinations />
                <Oceania />
                <Fluid />
                <YesTrip />
                <Exploration />
                <MiddleEast />
                <UnitedState />
                <More />
                <Budget />
                <SouthEast />
                <Scandinavia />
                <BoardPartner />
                <Guides />
                <PressSay />
                <ExplorePackage />
                
              </>
            }
          />
          
          {/* Testimonial Page */}
          <Route path="/testimonialpage" element={<TestimonialPage />} />
          <Route path="/FAQpage" element={<FAQpage />} />
          <Route path="/ContactUs" element={<ContactUs/>} />
          <Route path="/AboutUs" element={<AboutUs/>} />
          <Route path="/Blogpage" element={<Blogpage/>} />
          <Route path="/Visa" element={<Visa/>} />
          
         {/* explore destination */}
         <Route path="/Maldives" element={<Maldives/>} />
         <Route path ="/Bali" element={<Bali/>} />
         <Route path ="/Thailand" element={<Thailand/>} />
         <Route path ="/Abudhabi" element={<Abudhabi/>} />
         <Route path ="/Europe" element={<Europe/>} />
         <Route path ="/Vietnam" element={<Vietnam/>} />
         <Route path ="/Singapore" element={<Singapore/>} />
         <Route path ="/Greece" element={<Greece/>} />
         <Route path ="/Switzerland" element={<Switzerland/>} />
         <Route path ="/Mauritius" element={<Mauritius/>} />
         <Route path ="/Azerbaijan" element={<Azerbaijan/>} />
         <Route path ="/Dubai" element={<Dubai/>} />
         <Route path ="/Turkey" element={<Turkey/>} />
         <Route path ="/SriLanka" element={<SriLanka/>} />
         <Route path ="/Italy" element={<Italy/>} />
         <Route path ="/Spain" element={<Spain/>} />
         <Route path ="/NewZealand" element={<NewZealand/>} />
         <Route path ="/Australia" element={<Australia/>} />
         <Route path ="/Chennai" element={<Chennai/>} />
         <Route path ="/Kochi" element={<Kochi/>} />
         <Route path ="/Mumbai" element={<Mumbai/>} />
         <Route path ="/Delhi" element={<Delhi/>} />
         <Route path ="/Bangalore" element={<Bangalore/>} />
         <Route path ="/Pune" element={<Pune/>} />
         <Route path ="/Ahmedabad" element={<Ahmedabad/>} />
         <Route path ="/Kolkata" element={<Kolkata/>} />
         <Route path ="/Hyderabad" element={<Hyderabad/>} />
         <Route path ="/International-tour" element={<InternationalTour/>} />
         <Route path ="/International-honeymoon" element={<InternationalHoneymoon/>} />
         <Route path ="/Family-packages" element={<FamilyPackages/>} />
         <Route path ="/Luxury-packages" element={<LuxuryPackages/>} />
         <Route path ="/Budget-packages" element={<BudgetPackages/>} />
         <Route path ="/International-under-30k" element={<InternationalPackagesunder30K/>} />
         <Route path ="/International-under-40k" element={<InternationalPackagesunder40K/>} />
         <Route path ="/International-under-50k" element={<InternationalPackagesunder50K/>} />
         <Route path ="/International-under-75k" element={<InternationalPackagesunder75K/>} />
         <Route path ="/Honeymoon-under-50k" element={<InternationalHoneymoonunder50K/>} />
         <Route path ="/Honeymoon-under-1lakh" element={<InternationalHoneymoonUnder1lakh/>} />
         <Route path ="/Honeymoon-under-2lakhs" element={<InternationalHoneymoonunder2lakhs/>} />
         <Route path ="/International-under-3lakhs" element={<InternationalPackagesunder3lakhs/>} />

            {/* Honeymoon Gateway */}

         <Route path ="/spain-honeymoon" element={<SpainHoneymoonPackages/>} />
         <Route path ="/italy-honeymoon" element={<ItalyHoneymoonPackages/>} />
         <Route path ="/switzerland-honeymoon" element={<SwitzerlandHoneymoonPackages/>} />
         {/* <Route path ="/france-honeymoon" element={<FranceHoneymoonPackages/>} /> */}




        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
