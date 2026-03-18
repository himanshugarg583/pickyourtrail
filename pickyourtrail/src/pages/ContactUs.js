// import React, { useState } from "react";

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [status, setStatus] = useState("");

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (formData.name && formData.email && formData.message) {
//       setStatus("Thank you for reaching out! We'll get back to you soon.");
//       setFormData({ name: "", email: "", message: "" });
//     } else {
//       setStatus("Please fill out all fields.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         <div className="bg-white shadow-lg rounded-lg p-8">
//           <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
//             Contact Us
//           </h2>

//           <div className="grid md:grid-cols-2 gap-8">
//             {/* Contact Information Section */}
//             <div className="space-y-4">
//               <h3 className="text-xl font-semibold text-gray-700">Our Contact Information</h3>
//               <p className="text-gray-600">Feel free to reach out to us anytime!</p>
//               <p className="text-gray-600">📧 Email: contact@holidaywalle.com</p>
//               <p className="text-gray-600">📞 Phone: +1 (234) 567-890</p>
//               <p className="text-gray-600">📍 Address: 123 Holiday St., Travel City</p>
//             </div>

//             {/* Map Section */}
//             <div className="space-y-4">
//               <h3 className="text-xl font-semibold text-gray-700">Find Us Here</h3>
//               <div className="w-full h-64 bg-gray-300 rounded-md overflow-hidden">
//                 {/* Google Maps Embed */}
//                 <iframe
//                   width="100%"
//                   height="100%"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.849244303275!2d75.79807047453929!3d26.844746876687708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc97683954551%3A0xfef1826fed09da0f!2sImperial%20Milestones!5e0!3m2!1sen!2sin!4v1736940360532!5m2!1sen!2sin"
//                   allowFullScreen=""
//                   loading="lazy"
//                   className="rounded-md"
//                 ></iframe>
//               </div>
//             </div>
//           </div>

//           {/* Form Section */}
//           <div>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-gray-700" htmlFor="name">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-700" htmlFor="email">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-700" htmlFor="message">
//                   Your Message
//                 </label>
//                 <textarea
//                   name="message"
//                   id="message"
//                   value={formData.message}
//                   onChange={handleInputChange}
//                   required
//                   rows="4"
//                   className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               {status && (
//                 <p className="text-center text-green-500 font-medium">{status}</p>
//               )}

//               <div className="text-center">
//                 <button
//                   type="submit"
//                   className="w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 focus:outline-none"
//                 >
//                   Send Message
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;
