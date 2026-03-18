import React, { useEffect, useState } from 'react'
import { FaTimes} from "react-icons/fa";

export default function Phone() {
    const [isPopupVisible, setPopupVisible] = useState(false);
            const [confirmationMessage, setConfirmationMessage] = useState("");
          
            // Automatically show the popup after 5 seconds when the page is loaded
            useEffect(() => {
              const timer = setTimeout(() => {
                setPopupVisible(true);
              }, 60000); // Show popup after 5 seconds
          
              return () => clearTimeout(timer); // Clean up the timeout on unmount
            }, []);
            
            const togglePopup = () => {
              setPopupVisible(!isPopupVisible);
              setConfirmationMessage(""); // Clear the message when reopening the popup
            };
          
               // {form submission}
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
          
              
          
              // Show the confirmation message
              setConfirmationMessage(`Thank you, ${name}! We will reach out to you within 24 hours.`);
          
              // Automatically reset the confirmation message and show the form after 5 seconds
              setTimeout(() => {
                setConfirmationMessage(""); // Clear the message,
                setPopupVisible(false); // Close the popup,
              }, 2000);
            };
  return (
    <div>
      <div className="fixed bottom-4  left-0 z-10">
                                <button onClick={togglePopup} className="flex items-center justify-center">
                                  <img
                                    src="/images/cal_ce87.gif"
                                    alt="Call Us"
                                    className="w-20 bg-white rounded-full h-30 "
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
  )
}
