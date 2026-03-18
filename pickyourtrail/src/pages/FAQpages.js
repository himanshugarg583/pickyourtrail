import React, { useState, useEffect } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const faqCategories = [
  {
    title: "Changes to Itinerary",
    faqs: [
      {
        question: "Can I change my itinerary after booking?",
        answer: "Yes, you can request changes to your itinerary. However, changes may be subject to availability and additional charges.",
      },
      {
        question: "What happens if there are changes due to unforeseen circumstances?",
        answer: "Our team will work with you to provide alternative options or adjustments to your itinerary to ensure a smooth experience.",
      },
    ],
  },
  {
    title: "Before Booking",
    faqs: [
      {
        question: "Do I need travel insurance before booking?",
        answer: "While not mandatory, we highly recommend purchasing travel insurance to protect your trip against unforeseen circumstances.",
      },
      {
        question: "How can I find the best deals?",
        answer: "Our platform offers seasonal discounts and promotional deals. Subscribe to our newsletter to stay updated!",
      },
    ],
  },
  {
    title: "After Booking",
    faqs: [
      {
        question: "How do I access my booking details?",
        answer: "You can log into your account on our website to view and manage your booking details.",
      },
      {
        question: "Can I cancel my booking?",
        answer: "Yes, you can cancel your booking. Please review our cancellation policy for applicable fees and conditions.",
      },
    ],
  },
  {
    title: "During Travel",
    faqs: [
      {
        question: "Who do I contact in case of emergencies?",
        answer: "Our 24/7 support team is available to assist you. Contact details will be provided in your itinerary.",
      },
      {
        question: "What if I miss a scheduled activity?",
        answer: "Please contact our support team immediately. We will try to reschedule the activity if possible.",
      },
    ],
  },
];

const FAQPage = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCategories, setFilteredCategories] = useState(faqCategories);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Persist active category for user preference
  useEffect(() => {
    const savedCategory = localStorage.getItem("activeCategory");
    if (savedCategory !== null) setActiveCategory(Number(savedCategory));
  }, []);

  useEffect(() => {
    if (activeCategory !== null) {
      localStorage.setItem("activeCategory", activeCategory);
    }
  }, [activeCategory]);

  // Handle search
  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = faqCategories.map((category) => ({
        ...category,
        faqs: category.faqs.filter((faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter((category) => category.faqs.length > 0);
      setFilteredCategories(filtered);
    } else {
      setFilteredCategories(faqCategories);
    }
  }, [searchQuery]);

  const toggleCategory = (index) => {
    setActiveCategory(activeCategory === index ? null : index);
    setActiveQuestion(null); // Reset active question when category changes
  };

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const validateForm = () => {
    let isValid = true;
    let errors = {
      name: "",
      email: "",
      message: "",
    };

    if (!formData.name) {
      errors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.message) {
      errors.message = "Message is required";
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted:", formData);
      // You can replace the console log with your form submission logic (e.g., an API call)
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-200 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-black-500">Frequently Asked Questions</h1>
          <p className="text-gray-600 text-lg mt-4">
            Search for your queries or browse by category to find the answers you need.
          </p>
          <input
            type="text"
            placeholder="Search questions..."
            className="mt-6 w-full lg:w-2/3 bg-white py-3 px-4 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Form */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Have Any Questions?</h2>
            <p className="text-lg text-gray-600 mb-6">
              Can’t find the answers you’re looking for? Contact us, and our team will assist you.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-lg font-medium text-gray-700">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-lg font-medium text-gray-700">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="block text-lg font-medium text-gray-700">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  rows="4"
                ></textarea>
                {formErrors.message && <p className="text-red-500 text-sm mt-1">{formErrors.message}</p>}
              </div>

              <button
                type="submit"
                className="bg-green-500 text-white text-lg py-3 px-6 rounded-lg hover:scale-105 transition-transform shadow-md w-full"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right: FAQ Content */}
          <div>
            {filteredCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-6">
                <button
                  className="w-full bg-gray-100 py-4 px-6 text-left text-xl font-semibold text-gray-800 flex justify-between items-center hover:bg-gray-200 rounded-t-lg transition-all"
                  onClick={() => toggleCategory(categoryIndex)}
                >
                  {category.title}
                  {activeCategory === categoryIndex ? (
                    <FiChevronUp className="text-purple-600" size={24} />
                  ) : (
                    <FiChevronDown className="text-purple-600" size={24} />
                  )}
                </button>
                {activeCategory === categoryIndex && (
                  <div className="bg-gray-50 py-4 px-6 rounded-b-lg">
                    {category.faqs.map((faq, faqIndex) => (
                      <div key={faqIndex} className="mb-4 last:mb-0">
                        <button
                          className="w-full text-left text-lg font-medium text-gray-700 flex justify-between items-center"
                          onClick={() => toggleQuestion(faqIndex)}
                        >
                          {faq.question}
                          {activeQuestion === faqIndex ? (
                            <FiChevronUp className="text-blue-500" size={20} />
                          ) : (
                            <FiChevronDown className="text-blue-500" size={20} />
                          )}
                        </button>
                        {activeQuestion === faqIndex && (
                          <p className="mt-2 text-gray-600 pl-4 border-l-4 border-purple-500">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {filteredCategories.length === 0 && (
              <p className="text-center text-gray-400">No results found. Try a different query.</p>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.849244303275!2d75.79807047453929!3d26.844746876687708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc97683954551%3A0xfef1826fed09da0f!2sImperial%20Milestones!5e0!3m2!1sen!2sin!4v1736940360532!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
